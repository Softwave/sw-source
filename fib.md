---
title: fib.c
layout: page.html
tags: page
date: 2026-12-01
image: /img/fibScreen1.png
description: Blazing fast Fibonacci number finder in C, using the fast doubling method and GMP library. Calculates Fibonacci numbers with millions of digits in seconds.
---

# fib.c <img src="/img/gif/purpledolphin.gif" alt="file icon" class="inline-icon">

**Last Updated: 1 December 2026**

<div class="article-image"><img
	src="/img/fibScreen1.png"
	alt="fib.c screenshot"
	loading="lazy"
	decoding="async"
/>
</div>


One of my most popular YouTube videos is my demonstration of a fast Fibonacci number finder in C. The code is available below and [on GitHub](https://github.com/Softwave/fib.c). With clever programming (and with [GMP -- the GNU Multiple Precision Arithmetic Library](https://gmplib.org/), as well as refinements from others), this program can calculate,  *and print out,* Fibonacci numbers with millions of digits in fractions of a second. The algorithm is based on the fast doubling method, which allows us to compute Fibonacci numbers in logarithmic time. Ie: *O log n*.

The results speak for themselves. The *100 millionth* fibonacci number is calculated and printed to standard out in **0.38~** seconds on my machine. 

This is a number with **20,898,764** digits, and if we pipe it to a file it yields a twenty megabyte text file. 

If we search for the *five billionth* Fibonacci number, we get a number with *1,044,938,201* digits. It takes just *39~ seconds* to calculate this *almighty number*, which is over a gigabyte if piped to a file. 

Developed on Linux and cross-compiled to Windows and MS-DOS.

## Usage <img src="/img/gif/film3.gif" alt="file icon" class="inline-icon">

To run: `fib <nth Fibonacci number>` (prints the number only)

| Flag | Long form | Effect |
|------|-----------|--------|
| `-s` | `--silent` | Don't print the output number. |
| `-t` | `--time`   | Print calc time. |
| `-d` | `--digits` | Print digit count. |

Params can be mixed and combined (ex: `fib -std 1000000`).

## Building <img src="/img/gif/sparkles.gif" alt="file icon" class="inline-icon">

**Build on UNIX** *(requires GMP)*: `gcc fib.c -o fib -lgmp -O3`

**Cross-build for Windows from UNIX** *(requires w64-mingw32 & mingw64-gmp)*: `x86_64-w64-mingw32-gcc fib.c -o fib.exe libgmp-10.dll -O3`

**Build for MS-DOS** *(requires djgpp and GMP for it)*: `gcc fibdos.c -o fibdos.exe -lgmp -O3 -std=gnu99`

## Download <img src="/img/gif/pink file icon.png" alt="file icon" class="inline-icon">

<a href="https://github.com/Softwave/fib.c" class="button" target="_blank"><img src="/img/gif/science_wm.png" class="button-icon">Download Source</a>

<a href="https://drive.google.com/file/d/1sYN0X5hVxnfEZobiyXHsx5r253bnV6Pg/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/msdos_16x16.png" class="button-icon">MS-DOS Binary</a>

<a href="https://drive.google.com/file/d/18uQBKYxPJYYhvzIIds5Tq3at2DT7DxEC/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/linux_wm.png" class="button-icon">Linux Binary</a>

<a href="https://drive.google.com/file/d/12e7mqJZPFXmRLF5uL7Wom0XfYlXvEQFy/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/win16.png" class="button-icon">Windows Binary</a>

## Source Code <img src="/img/gif/planet.gif" alt="file icon" class="inline-icon">
<pre class="collapsed">
<code>
/*
Calculate Fibonacci Numbers
Originally written by Softwave (https://s0ftwave.net/)
(https://github.com/Softwave)
Additions by by Francesco146] (https://github.com/Francesco146)
and LizzyFleckenstein03 (https://github.com/LizzyFleckenstein03)
And more by Softwave ^_^
Public Domain
https://creativecommons.org/publicdomain/zero/1.0/
Last updated: 19 June 2026
*/

#include &lt;stdio.h&gt;
#include &lt;locale.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
#include &lt;gmp.h&gt;

// Prototype for single file version 
static void my_fib(mpz_t result, unsigned long n);
        
#ifdef _WIN32
#include &lt;windows.h&gt;
static double now_seconds(void)
{
    LARGE_INTEGER freq, t;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&t);
    return (double)t.QuadPart / (double)freq.QuadPart;
}
#else
#include &lt;time.h&gt;
static double now_seconds(void)
{
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (double)ts.tv_sec + (double)ts.tv_nsec / 1e9;
}
#endif

/* mpz_sizeinbase is sometimes one too big,
 * because of how it uses bits to quickly count digits.
 * So we make sure it is exact. We compare it
 * with the smallest number with sz digits (10^(sz-1))
 * and if it's smaller, we remove one digit from the count.
 */
static size_t exact_digits(const mpz_t f)
{
    size_t sz = mpz_sizeinbase(f, 10);
    if (sz <= 1)
    {
        return 1;
    }

    mpz_t p;
    mpz_init(p);
    mpz_ui_pow_ui(p, 10, sz - 1);
    if (mpz_cmp(f, p) < 0)
    {
        sz--;
    }
    mpz_clear(p);
    return sz;
}

static int usage(const char *prog)
{
    fprintf(stderr,
            "fib.c -- Fast Fibonacci number calculator\n"
            "by Softwave (https://s0ftwave.net/)\n"
            "usage: %s [-s] [-t] [-d] NUM\n"
            "  -s, --silent  Don't print output number.\n"
            "  -t, --time    Print calc time.\n"
            "  -d, --digits  Print digit count.\n"
            "Options can be combined and put in any order (ex: -std).\n",
            prog);
    return EXIT_FAILURE;
}

int main(int argc, char *argv[])
{
    setlocale(LC_NUMERIC, ""); // So we can put commas in the thousands place
    int showNumber = 1;
    int showTime = 0;
    int showDigits = 0;
    char *num_arg = NULL;

    // Command line args. --silent, --time, --digits, and the input num.
    for (int i = 1; i < argc; i++)
    {
        const char *arg = argv[i];

        if (strcmp(arg, "--silent") == 0)
        {
            showNumber = 0;
        }
        else if (strcmp(arg, "--time") == 0)
        {
            showTime = 1;
        }
        else if (strcmp(arg, "--digits") == 0)
        {
            showDigits = 1;
        }
        else if (arg[0] == '-' && arg[1] != '\0')
        {
            // Combining params. Ex: -std
            for (const char *c = arg + 1; *c != '\0'; c++)
            {
                if (*c == 's')
                {
                    showNumber = 0;
                }
                else if (*c == 't')
                {
                    showTime = 1;
                }
                else if (*c == 'd')
                {
                    showDigits = 1;
                }
                else
                {
                    fprintf(stderr, "%s: unknown option '-%c'\n", argv[0], *c);
                    return usage(argv[0]);
                }
            }
        }
        else if (num_arg == NULL)
        {
            num_arg = argv[i];
        }
        else
        {
            fprintf(stderr, "%s: unexpected argument '%s'\n", argv[0], arg);
            return usage(argv[0]);
        }
    }

    if (num_arg == NULL)
    {
        return usage(argv[0]);
    }

    char *end = NULL;
    unsigned long count = strtoul(num_arg, &end, 10);
    if (*end != '\0' || end == num_arg)
    {
        fprintf(stderr, "%s: invalid number '%s'\n", argv[0], num_arg);
        return usage(argv[0]);
    }

    mpz_t f;
    mpz_init(f);

    const double start_time = now_seconds();
    /* We can use the built-in fibonacci function that GMP has,
    * but I've wanted to make my own. ^_^
    mpz_initpz_fib_ui(f, count);*/
    my_fib(f, count);
    const double end_time = now_seconds();

    // Print the num itself
    size_t digits = 0;
    if (showNumber)
    {
        // mpz_out_str is how many chars were
        // written out. IE: the digit count.
        digits = mpz_out_str(stdout, 10, f);
        printf("\n");
        if (digits == 0)
        {
            return EXIT_FAILURE;
        }
    }
    else if (showDigits)
    {
        digits = exact_digits(f);
    }

    mpz_clear(f);

    // Print the input number as the nth Fibonacci number if we're showing stats
    if ((showDigits || showTime) && printf("\nF(%'lu)\n", count) < 0)
    {
        return EXIT_FAILURE;
    }
    if (showDigits && printf("Digits: %'zu\n", digits) < 0)
    {
        return EXIT_FAILURE;
    }
    if (showTime &&
        printf("Calculation Time: %lf seconds\n", end_time - start_time) < 0)
    {
        return EXIT_FAILURE;
    }
    if (fflush(stdout) == EOF)
    {
        return EXIT_FAILURE;
    }

    return EXIT_SUCCESS;
}

// Calc F(n) via the fast-doubling method.
static void my_fib(mpz_t result, unsigned long n)
{
    if (n < 2)
    {
        mpz_set_ui(result, n);
        return;
    }

    // a = F(k), b = F(k-1)
    mpz_t a, b, a2, b2;
    mpz_init_set_ui(a, 1);
    mpz_init_set_ui(b, 0);
    mpz_inits(a2, b2, NULL);

    // We find the largest power of 2 that fits in n
    unsigned long mask = 1;
    while (mask <= n / 2)
    {
        mask <<= 1;
    }
    int k_odd = 1;

    // Loop through n's bits, doubling k and adding 1 if the bit is set.
    // With a = F(k) and b = F(k-1), we see:
    // F(2k-1) = F(k)^2 + F(k-1)^2
    // F(2k+1) = 4F(k)^2 - F(k-1)^2 + 2(-1)^k
    // F(2k) = F(2k+1) - F(2k-1)
    // Then keeps F(2k) and F(2k-1) if the bit is 0, or F(2k+1) and F(2k) if the
    // bit is 1.
    for (mask >>= 1; mask > 1; mask >>= 1)
    {
        mpz_mul(a2, a, a); // F(k)^2
        mpz_mul(b2, b, b); // F(k-1)^2

        // F(2k-1) = F(k)^2 + F(k-1)^2
        mpz_add(b, a2, b2);

        // F(2k+1) = 4F(k)^2 - F(k-1)^2 + 2(-1)^k
        mpz_mul_2exp(a, a2, 2);
        mpz_sub(a, a, b2);
        if (k_odd)
        {
            mpz_sub_ui(a, a, 2);
        }
        else
        {
            mpz_add_ui(a, a, 2);
        }

        // F(2k) = F(2k+1) - F(2k-1)
        k_odd = (n & mask) != 0;
        if (k_odd)
        {
            mpz_sub(b, a, b); // k is now 2k+1: We keep F(2k+1) and F(2k)
        }
        else
        {
            mpz_sub(a, a, b); // k is now 2k: We keep F(2k) and F(2k-1)
        }
    }

    // The last bit we deal with outside loop
    if (n & 1)
    {
        // F(2k+1) = (2F(k) + F(k-1)) (2F(k) - F(k-1)) + 2(-1)^k
        mpz_mul_2exp(a2, a, 1);
        mpz_add(b2, a2, b);
        mpz_sub(a2, a2, b);
        mpz_mul(result, a2, b2);
        if (k_odd)
        {
            mpz_sub_ui(result, result, 2);
        }
        else
        {
            mpz_add_ui(result, result, 2);
        }
    }
    else
    {
        // F(2k) = F(k) (F(k) + 2F(k-1))
        mpz_mul_2exp(b2, b, 1);
        mpz_add(b2, b2, a);
        mpz_mul(result, a, b2);
    }

    mpz_clears(a, b, a2, b2, NULL);
}

</code>
</pre>

## Credits <img src="/img/gif/axolotl2.gif" alt="file icon" class="inline-icon">

Uses [GMP](https://gmplib.org/) for arbitrary precision arithmetic. 

Originally written by [Softwave](https://s0ftwave.net/).
Massive speedups by [Francesco146](https://github.com/Francesco146)
and [LizzyFleckenstein03](https://github.com/LizzyFleckenstein03).

More additions then by myself (Softwave).

## On YouTube <img src="/img/gif/film3.gif" alt="file icon" class="inline-icon">

Featured in YouTube videos with together **more than a million views!**

Note: The latest versions of the program are **far, far faster** than the versions depicted in these videos. 

[![Computers are fast!](https://img.youtube.com/vi/MbIiAr5dt24/mqdefault.jpg)](https://youtu.be/MbIiAr5dt24)

### [Computers are fast!](https://youtu.be/MbIiAr5dt24)

[![Computers are REALLY fast!](https://img.youtube.com/vi/cmshJmQ6o90/mqdefault.jpg)](https://youtu.be/cmshJmQ6o90)

### [Computers are REALLY fast!](https://youtu.be/cmshJmQ6o90)

## News <img src="/img/gif/planet.gif" alt="file icon" class="inline-icon">

**Coming soon as an iPhone app!** *(2027)*


<div class="image-gallery">
	<img
		src="/img/screens/fibUIScreen1.png"
		alt="Space scene with a planet and stars"
		loading="lazy"
		decoding="async"
	/>
	<img
		src="/img/screens/fibUIScreen2.png"
		alt="A more blue and purple scene"
		loading="lazy"
		decoding="async"
	/>
</div>




## License <img src="/img/gif/sparkles.gif" alt="file icon" class="inline-icon">

[Public Domain/CC0](https://creativecommons.org/publicdomain/zero/1.0/)


<style>
h2 {
    margin-bottom: 0em;
    margin-top: 0em;
}

.button {
    padding: 6px 10px;
}
</style>
