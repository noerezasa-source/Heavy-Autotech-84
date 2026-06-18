from PIL import Image

# Open the image
img = Image.open('/home/the-ardyansa/Documents/heavy-autotech/public/images/logos/cat.png')
w, h = img.size

# We want a landscape crop centered at (w/2, h/2)
# Let's crop a box of width w, and height = w * 0.6 to make it landscape (e.g. 335 x 201)
crop_height = int(w * 0.65)
top = (h - crop_height) // 2
bottom = top + crop_height

cropped = img.crop((0, top, w, bottom))
cropped.save('/home/the-ardyansa/Documents/heavy-autotech/public/images/logos/cat.png')
print("Cropped successfully to landscape:", cropped.size)
