/* Moteur « laine » : chaque brin est une courbe 3D torsadée (3 plis), dessinée en champ de hauteur, puis éclairée. gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC */
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline float hash2(int x,int y){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static inline float vn(float x,float y){float fx=floorf(x),fy=floorf(y);int ix=(int)fx,iy=(int)fy;x-=fx;y-=fy;x=x*x*(3-2*x);y=y*y*(3-2*y);
 return mixf(mixf(hash2(ix,iy),hash2(ix+1,iy),x),mixf(hash2(ix,iy+1),hash2(ix+1,iy+1),x),y);}
/* fibres : bandes étirées le long du pli, avec des octaves plus fines quand on s'approche */
static inline float fib(float a,float s,int id,float R){float q=a*4.2f+s*1.9f; float f=vn(q*1.6f+id*13.1f,s*.55f+id*7.f)*.55f+vn(q*4.1f,s*.9f+id*3.f)*.3f; if(R>20)f+=vn(q*9.f,s*1.4f+id*5.f)*.22f*fminf(1,(R-20)/20.f); if(R>55)f+=vn(q*22.f,s*2.1f+id*9.f)*.16f*fminf(1,(R-55)/50.f); return f;}
/* P: x y z R r g b s  (8 floats) ; off: débuts ; mat: 0 laine, 1 bois, 2 lisse */
void raster(const float*P,const int*off,const int*mat,int ns,int W,int H,float*Z,float*N,float*A,float*M){
 const int TH=48;int nb=(H+TH-1)/TH;
 #pragma omp parallel for schedule(dynamic,1)
 for(int b=0;b<nb;b++){int y0b=b*TH,y1b=(b+1)*TH;if(y1b>H)y1b=H;
  for(int k=0;k<ns;k++){int m=mat[k];
   for(int i=off[k];i<off[k+1]-1;i++){const float*p=P+8*i,*q=p+8;float Rm=fmaxf(p[3],q[3])*1.08f;if(Rm<=0.05f)continue;
    float mny=fminf(p[1],q[1])-Rm,mxy=fmaxf(p[1],q[1])+Rm;if(mxy<y0b||mny>=y1b)continue;
    float mnx=fminf(p[0],q[0])-Rm,mxx=fmaxf(p[0],q[0])+Rm;if(mxx<0||mnx>=W)continue;
    float dx=q[0]-p[0],dy=q[1]-p[1],l2=dx*dx+dy*dy;if(l2<1e-6f)l2=1e-6f;float il2=1/l2,l=sqrtf(l2),ex=dx/l,ey=dy/l;
    float slz=(q[2]-p[2])/fmaxf(l,Rm*.02f);slz=fmaxf(-4.f,fminf(4.f,slz));float sm=sqrtf(1+slz*slz),ism=1/sm;
    int x0=(int)fmaxf(0,mnx),x1=(int)fminf(W-1,mxx),y0=(int)fmaxf(y0b,mny),y1=(int)fminf(y1b-1,mxy);
    for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float rx=x+.5f-p[0],ry=y+.5f-p[1];float a0=rx*ex+ry*ey,v0=-rx*ey+ry*ex;float R=mixf(p[3],q[3],fminf(1,fmaxf(0,a0/l)));float rho=R*R-v0*v0;rho=rho>0?sqrtf(rho):0;
      float ap=a0+slz*rho*ism;float u=ap/l;u=u<0?0:u>1?1:u;float ec=ap-u*l,d1=a0-u*l;float d2=v0*v0+d1*d1;if(d2>R*R*1.16f)continue;float v=v0;
      float zc=mixf(p[2],q[2],u),s=mixf(p[7],q[7],u);int o=y*W+x;
      if(zc+R*1.1f<Z[o])continue;float r=mixf(p[4],q[4],u),g=mixf(p[5],q[5],u),bl=mixf(p[6],q[6],u);
      if(m==0){const float kk=6.2831853f/5.6f;float best=-1e9f,bc=0,bdc=0,bdd=0,brp=1;int bi=0;
        float irr=.94f+.14f*vn(s*.35f+k*3.7f,k*1.3f);
        for(int i3=0;i3<3;i3++){float th=s*kk+i3*2.0943951f;float sn=sinf(th),cs=cosf(th);float rp=R*.555f*irr*(.95f+.1f*vn(s*.6f,i3*9.f+k)),rc=R*.47f;float c=rc*sn,w=v-c;float t=rp*rp-w*w;if(t<=0)continue;float h=rc*cs+sqrtf(t);if(h>best){best=h;bc=c;bdc=rc*kk*cs/R;bdd=-rc*kk*sn/R;brp=rp;bi=i3;}}
        if(best<-1e8f)continue;float hh=best*best-d1*d1;if(best<=0||hh<=0)continue;hh=sqrtf(hh);float zz=zc+hh;float ta=fmaxf(-4,fminf(4,-d1/fmaxf(hh,R*.1f)));float gh=fminf(4,best/fmaxf(hh,R*.1f));if(zz<=Z[o])continue;
        float w=(v-bc)/brp;w=fmaxf(-.985f,fminf(.985f,w));float a=asinf(w)*.6366f;float sq=sqrtf(1-w*w);
        float hs=(bdd+w/sq*bdc)*gh+ta,hv=-w/sq*gh;
        float e=.05f;float f0=fib(a,s,bi+k*3,R);float fs=(fib(a,s+e,bi+k*3,R)-f0)/e,fv=(fib(a+e,s,bi+k*3,R)-f0)/e;
        hs+=fs*.22f;hv+=fv*.30f*(1-fabsf(w)*.6f);
        float nx=-(hs*ex-hv*ey),ny=-(hs*ey+hv*ex);nx=-(hs*ex+hv*(-ey));ny=-(hs*ey+hv*ex);float in=1/sqrtf(nx*nx+ny*ny+1);
        Z[o]=zz;N[2*o]=nx*in;N[2*o+1]=ny*in;float al=.60f+.72f*f0;al*=1-.38f*w*w*w*w; /* creux entre les plis */
        A[3*o]=r*al;A[3*o+1]=g*al;A[3*o+2]=bl*al;M[o]=0;
      }else{float t=R*R-d2;if(t<=0)continue;float h=sqrtf(t);float zz=zc+h;float ta=fmaxf(-4,fminf(4,-d1/fmaxf(h,R*.1f)));if(zz<=Z[o])continue;float w=v/R;float hs=ta,hv=-w/fmaxf(.12f,h/R);
        float al=1;if(m==1){float a=asinf(w);float g1=vn(a*7.f+k*5,s*.10f),g2=vn(a*26.f+k*7+vn(s*.2f,a*2)*1.5f,s*.16f),g3=vn(a*60.f,s*1.2f);al=.78f+.22f*g1+.16f*g2-.10f*(g3>.78f);hv+=(g2-.5f)*.05f;}
        float nx=-(hs*ex+hv*(-ey)),ny=-(hs*ey+hv*ex);float in=1/sqrtf(nx*nx+ny*ny+1);
        Z[o]=zz;N[2*o]=nx*in;N[2*o+1]=ny*in;A[3*o]=r*al;A[3*o+1]=g*al*(m==1?.96f+.04f*al:1);A[3*o+2]=bl*al*(m==1?.9f+.1f*al:1);M[o]=m==1?.55f:.25f;}
    }}}}}
/* éclairage : soleil rasant avec ombre portée douce, ciel, rebond saturé, duvet */
void shade(int W,int H,const float*Z,const float*N,const float*A,const float*M,const float*AO,const float*L,float dmax,float pen,const float*sun,const float*sky,float*C,float*F){
 float lx=L[0],ly=L[1],lz=L[2],lh=sqrtf(lx*lx+ly*ly),tanE=lz/lh,ux=lx/lh,uy=ly/lh;const int NS=46;float T[46];for(int i=0;i<NS;i++)T[i]=1.6f*powf(dmax/1.6f,i/(float)(NS-1));
 #pragma omp parallel for schedule(dynamic,16)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){int o=y*W+x;float z=Z[o];float nx=N[2*o],ny=N[2*o+1],nz=sqrtf(fmaxf(0,1-nx*nx-ny*ny));float ndl=nx*lx+ny*ly+nz*lz;
  float occ=0;float j=.95f+.10f*hash2(x,y);
  if(ndl>-.3f)for(int i=0;i<NS;i++){float t=T[i]*j;int sx=(int)(x+ux*t),sy=(int)(y+uy*t);if(sx<0||sy<0||sx>=W||sy>=H)break;float d=Z[sy*W+sx]-(z+t*tanE);if(d>0){float q=d/(t*pen+1.5f);if(q>occ){occ=q;if(occ>=1){occ=1;break;}}}}
  float sh=1-occ;sh=sh*sh*(3-2*sh);float m=M[o];float wr=m>0?.05f:.22f;float dif=fmaxf(0,(ndl+wr)/(1+wr))*sh;float ao=AO[o];
  float skyd=(.62f+.38f*nz-.16f*ny)*ao;float sheen=m>0?0:powf(1-nz,3.f)*.35f*(.35f+.65f*sh)*ao;
  float hx=lx,hy=ly,hz=lz+1,hi=1/sqrtf(hx*hx+hy*hy+hz*hz);float ndh=fmaxf(0,(nx*hx+ny*hy+nz*hz)*hi);float sp=m>0.01f?m*powf(ndh,38.f)*sh*.75f:0;
  float lum=0;for(int c=0;c<3;c++){float a=A[3*o+c];float li=dif*sun[c]+skyd*sky[c];float bounce=(1-ao)*.30f+.05f;float v=a*li+a*a*bounce*(.35f+.4f*sh)+a*sheen+sheen*.05f+sp;C[3*o+c]=v;lum+=li;}
  F[o]=lum/3;}}
/* duvet : petites fibres courbes posées après l'éclairage. h: x y z dx dy bend len r g b alpha (11) */
void hairs(const float*h,int n,int W,int H,const float*Z,const float*F,float*C,float width){
 for(int i=0;i<n;i++){const float*p=h+11*i;int bx=(int)p[0],by=(int)p[1];if(bx<2||by<2||bx>=W-2||by>=H-2)continue;if(Z[by*W+bx]>p[2]+p[6]*.25f+3)continue;float f=fmaxf(.38f,F[by*W+bx]);
  int st=(int)(p[6]*1.3f)+3;float ds=p[6]/st,x=p[0],y=p[1],ang=atan2f(p[4],p[3]);for(int k=0;k<st;k++){ang+=p[5]*ds;x+=cosf(ang)*ds;y+=sinf(ang)*ds;float t=k/(float)st;int ix=(int)floorf(x-.5f),iy=(int)floorf(y-.5f);if(ix<0||iy<0||ix>=W-1||iy>=H-1)break;
   if(Z[iy*W+ix]>p[2]+p[6]*.6f)continue;float fx=x-.5f-ix,fy=y-.5f-iy;float al=p[10]*(1-t*t)*ds*width;
   for(int a=0;a<2;a++)for(int b=0;b<2;b++){float w=(a?fy:1-fy)*(b?fx:1-fx)*al;if(w>1)w=1;float*c=C+3*((iy+a)*W+ix+b);for(int q=0;q<3;q++)c[q]+=(p[7+q]*f*1.18f+.012f-c[q])*w;}}}}
