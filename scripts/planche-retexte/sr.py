import cv2, sys, time
img = cv2.imread(sys.argv[1]); out = sys.argv[2]
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel('EDSR_x4.pb'); sr.setModel('edsr', 4)
t = time.time(); up = sr.upsample(img); print(up.shape, round(time.time()-t,1), 's')
cv2.imwrite(out, up)
