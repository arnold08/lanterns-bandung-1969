"""Straightens Mang Ujang out of ../prototype/img/scene8-first-drawing.jpg, where Alin holds the drawing up on the bemo, for the wall game in scene 17.
Writes a small picture to put into index.html as UJANG (base64): python3 sheet_ujang.py ujang-sheet.jpg"""
import sys, numpy as np
from PIL import Image, ImageFilter
im=Image.open('../prototype/img/scene8-first-drawing.jpg').convert('RGB'); W,H=300,424
src=[(600,757),(834,799),(708,1168),(470,1084)]; dst=[(0,0),(W,0),(W,H),(0,H)]   # the corners of the sheet in the picture
A=[];B=[]
for (x,y),(u,v) in zip(dst,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];B+=[u,v]
g=im.transform((W,H),Image.PERSPECTIVE,tuple(np.linalg.solve(np.array(A,float),np.array(B,float))),Image.BICUBIC).convert('L')
a=np.asarray(g,np.float32).copy(); a[160:262,262:]=np.nan; a[412:,:40]=np.nan        # the fingers holding it
b=20; t=np.array([[np.nanpercentile(a[max(0,y-20):y+b+20,max(0,x-20):x+b+20],92) for x in range(0,W,b)] for y in range(0,H,b)])  # how bright the paper is
t=np.asarray(Image.fromarray(np.clip(t,0,255).astype(np.uint8)).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(10)),np.float32)
r=np.where(np.isnan(a),1,np.clip(a/t,0,1)); r=np.clip((r-.12)/.8,0,1); r[:3]=r[-3:]=1; r[:,:3]=r[:,-3:]=1; r[415:,:45]=1; r=r[...,None]
out=np.array([66,60,58])*(1-r)+np.array([247,239,220])*r
Image.fromarray(out.astype(np.uint8)).resize((210,297),Image.LANCZOS).save(sys.argv[1],quality=80)
