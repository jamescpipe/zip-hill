import sys
from PIL import Image
fs=sys.argv[2:];W=800;H=450
o=Image.new('RGB',(W*2,H*((len(fs)+1)//2)))
for i,f in enumerate(fs):o.paste(Image.open(SHOTS+f).convert('RGB').resize((W,H)),((i%2)*W,(i//2)*H))
o.save(SHOTS+sys.argv[1])
