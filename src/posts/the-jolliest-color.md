---
id: 5
title: The Jolliest Color
description: Generating the color with the most holiday spirit.
date: "2026-12-21"
---

<sub>This post is a joke. Do not take it seriously.</sub>

So, its finally the holiday season. Weather you celebrate Christmas, Hanukkah,
Kwanzaa, or any other December-ish celebration, it's time to get jolly.

But, how can we even get jolly if we don't know what to color everything?

Well, I've got a solution for you,
<a href="https://github.com/Logan-010/JollyGen" target="_blank">JollyGen</a>! Just pass in your favorite
dataset for holiday spirit and let JollyGen determine the perfect, jolliest,
most amazing color for your holiday! And the best part, JollyGen is faith
agnostic! As long as there's an image dataset for whatever celebration you want,
JollyGen can pick out the best color for you regardless.

Let's dive in to some of the code. And yes, I'm using Haskell. Why? Because I
decided to.

JollyGen uses the Bayesian average to determine the perfect jolliest color, and
this is like an average with a preexisting bias and constant. I'm using this as
opposed to a regular average as a regular average would most likely just make a
gray or brown color.

```hs
bayesianAverage :: Word8 -> Double -> Word64 -> Word64 -> Double
bayesianAverage expected constant dataPointSum numDataPoints =
  (fromIntegral expected * constant + fromIntegral dataPointSum)
    / (constant + fromIntegral numDataPoints)
```

For the example, I focused on Christmas since its generally a pretty large
holiday with a lot of images, which means a lot of color to work with. What
color do we generally associate with Christmas? Red (or green, or dark green, or
dark red, take your pick)! So for the *bias* I'm using the RGB color code (255,
70, 10).

```hs
expectedColor :: (Word8, Word8, Word8)
expectedColor = (255, 70, 10)
```

Now, the Bayesian average also needs a constant value. But, this cannot be an
arbitrary number as I'm passing in the sums of an images red green and blue
channels respectively. The constant must be based on how many pixels in total
are being used from ALL images. This can be generated with a simple function,
along with determining how much the result is *pulled* to the expected color (I
use %20).

```hs
expectedInfluence :: Double
expectedInfluence = 0.2

calculateConstant :: Word64 -> Double -> Double
calculateConstant numPixels influence =
  fromIntegral numPixels * influence / (1 - influence)
```

Great, now that there's some helper functions for our calculations, it's time to
work with the actual image pixel data.

There's a lot of ways to do this, however, what I've found to be the simplest
and most efficient, is to spawn a worker task for every image, calculate the
total pixels, then count the red green and blue channels. This worker then
returns these values, and combines it with the global total of values in an
atomic update. Then, after all workers finish, the global total is read and used
to calculate that amazing jolly color.

For the calculated totals, I create a simple data structure of 4 unsigned (there
is no negative numbers in colors or pixel count) 64 bit integers.

```hs
data ColorSum
  = ColorSum
      !Word64
      !Word64
      !Word64
      !Word64
  deriving (Show)
```

It's trivial to implement `Monoid` and `Semigroup` instances, making it even easier
to calculate the global total.

```hs
instance Semigroup ColorSum where
  ColorSum n r g b <> ColorSum n' r' g' b' =
    ColorSum (n + n') (r + r') (g + g') (b + b')

instance Monoid ColorSum where
  mempty = ColorSum 0 0 0 0
```

<sub>`Semigroup` declares that there's one *combine* operation between two
values of `ColorSum`, whereas `Monoid` declares what an empty value of
`ColorSum` is (all zeros).</sub>

That's pretty much it on the calculation side, now JollyGen just needs to read
and decode all the images in their own worker tasks, count all the needed
values, and modify the global sum. Then run the final calculation, and done! The
jolliest color.

```hs
-- List the contents of the directory p and capture the result value l.
listDirectory p >>= \l -> do
  colorSum <- newMVar mempty
  remaining <- newMVar (length l)
  done <- newEmptyMVar

-- For ever entry (image file) in the directory, spawn a worker thread.
forM_ l $ \v -> do
  -- Spawn a worker thread and run the callback after finishing.
  forkFinally
    -- What each worker thread runs.
    ( do
        -- Decode the image (join path p with image name v).
        image <-
          readImage (p </> v) >>= \case
            Left e -> fail e
            Right i -> pure i
        -- Process the image (count the pixels and color channels).
        cs <- evaluate $ process (convertRGB8 image)
        -- Update the global sum by combining it with the current image sum.
        modifyMVar_ colorSum (\is -> pure (is <> cs))
    )
    $ \_ ->
      -- Track the operations remaining. If none remain, write a value to done.
      modifyMVar_ remaining $ \n -> do
        when (n == 1) $ putMVar done ()
        pure (n - 1)
```

Then, the final step, run the calculation and determine the perfect jolliest color.

```hs
-- Read the global sum
ColorSum px sr sg sb <- readMVar colorSum
-- Calculate the constant based on the total number of pixels and influence.
let cconst = calculateConstant px expectedInfluence
    (er, eg, eb) = expectedColor
    -- Calculate the bayesian average of the red green and blue channels.
    (ar, ag, ab) =
      (bayesianAverage er cconst sr px,
      bayesianAverage eg cconst sg px,
      bayesianAverage eb cconst sb px)

-- Print the result as hex.
putStrLn $ rgbToHex (round ar) (round ag) (round ab)
```

<sub>Full code is omitted. View the entire source on the <a href="https://github.com/Logan-010/JollyGen" target="_blank">GitHub page</a>.</sub>

Great! Now, what actually is the jolliest color?

Well, for the
<a href="https://huggingface.co/datasets/mlnomad/imnet1k_Christmas_stocking" target="_blank">Christmas image dataset</a>
I found, using the bias color value and influence, the jolliest color is…

`#9F6552`.

<img alt="The most jolly color of them all." src="/blog/the-jolliest-color/jolliest-color.jpg" loading="lazy" />

Just seeing this fills me with an insurmountable amount of holiday spirit.

Anyway, that's all for this blog post. Enjoy the good food, hopefully pleasant
snow, and love your families. Happy Holidays!
