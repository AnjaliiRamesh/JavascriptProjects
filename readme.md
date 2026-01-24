In R, a factor is a data structure used to store categorical (qualitative) data with a fixed set of possible values called levels.

Key points

Used for categories (e.g., gender, status, grade)

Stores values as levels, not raw text

Very important for statistical modeling

# Quiz time
box sizing: border-box why??
👉 Padding and border are added outside the width/height, so elements become bigger than expected and layouts break.

In short:
With border-box → size stays fixed ✅
Without it → size increases unexpectedly ❌

Without this, if you set an element to be 100px wide and add 10px padding horizontally, the total width becomes 120px (100px + 10px padding on each side)

With border-box, if you set an element to be 100px wide, it will stay 100px wide total, and the padding will be taken from inside that width