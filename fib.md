---
title: fib.c
layout: page.html
tags: page
date: 2026-06-19
image: /img/fibScreen1.png
description: Blazing fast Fibonacci number finder in C, using the fast doubling method and GMP library. Calculates Fibonacci numbers with millions of digits in seconds.
---

# fib.c <img src="/img/gif/purpledolphin.gif" alt="file icon" class="inline-icon">

**Last Updated: 19 June 2026**

<div class="article-image"><img
	src="/img/fibScreen1.png"
	alt="fib.c screenshot"
	loading="lazy"
	decoding="async"
/>
</div>


One of my most popular YouTube videos is my demonstration of a fast Fibonacci number finder in C. The code is available below and [on GitHub](https://github.com/Softwave/fib.c). With clever programming (and with [GMP -- the GNU Multiple Precision Arithmetic Library](https://gmplib.org/), as well as refinements from others), this program can calculate,  *and print out,* Fibonacci numbers with millions of digits in fractions of a second. The algorithm is based on the fast doubling method, which allows us to compute Fibonacci numbers in logarithmic time. Ie: *O log n*.

The results speak for themselves. The *100 millionth* fibonacci number is calculated and printed to standard out in 1.46 seconds on my machine. 

This is a number with over **20 million digits**, and that if we pipe to a file yeilds us a twenty megabyte text file. 

If we search for the *five billionth* Fibonacci number, we get a number with over **1.04 billion digits**. It takes just 1 minute and 56 seconds to calculate and print this *almighty number*, and the resulting text file is over a full gigabyte in size.

Developed on Linux and cross-compiled to Windows and MS-DOS. 

## Video Demo <img src="/img/gif/film3.gif" alt="file icon" class="inline-icon">

<iframe width="560" height="315" src="https://www.youtube.com/embed/cmshJmQ6o90?si=N2sMcDPmc9MibcPw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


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
#include &lt;stdlib.h&gt;
#include &lt;ctype.h&gt;
#include &lt;gmp.h&gt;

#ifdef _WIN32
#include &lt;windows.h&gt;
static double now_seconds(void)
{
    LARGE_INTEGER freq, t;
    QueryPerformanceFrequency(&freq);
    QueryPerformanceCounter(&t);
    return (double) t.QuadPart / (double) freq.QuadPart;
}
#else
#include &lt;time.h&gt;
static double now_seconds(void)
{
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (double) ts.tv_sec + (double) ts.tv_nsec / 1e9;
}
#endif

int main(int argc, char *argv[])
{
    // Get User Input
    if (argc < 2 || argc > 3)
    {
        printf("usage: %s [-p] NUM\n", argv[0]);
        return EXIT_FAILURE;
    }

    int plain = 0;
    char *num_arg = NULL;

    if (argc == 3)
    {
        if (strcmp(argv[1], "-p") == 0 || strcmp(argv[1], "--plain") == 0)
        {
            plain = 1;
        }
        else
        {
            printf("usage: %s [-p] NUM\n", argv[0]);
            return EXIT_FAILURE;
        }
        num_arg = argv[2];
    }
    else
    {
        num_arg = argv[1];
    }

    long count = strtol(num_arg, NULL, 10);

    // Setup GMP
    mpz_t a, b, p, q;
    mpz_init_set_ui(a, 1);
    mpz_init_set_ui(b, 0);
    mpz_init_set_ui(p, 0);
    mpz_init_set_ui(q, 1);

    mpz_t tmp;
    mpz_init(tmp);

    // Start timing
    const double start_time = now_seconds();

    while (count > 0)
    {
        if (count % 2 == 0)
        {
            mpz_mul(tmp, q, q);
            mpz_mul(q, q, p);
            mpz_mul_2exp(q, q, 1);
            mpz_add(q, q, tmp);
            mpz_mul(p, p, p);
            mpz_add(p, p, tmp);
            count /= 2;
        }
        else
        {
            mpz_mul(tmp, a, q);
            mpz_mul(a, a, p);
            mpz_addmul(a, b, q);
            mpz_add(a, a, tmp);
            mpz_mul(b, b, p);
            mpz_add(b, b, tmp);
            count -= 1;
        }
    }

    // End timing
    const double end_time = now_seconds();

    // Print the result to standard out
    mpz_out_str(stdout, 10, b);
    printf("\n");

    // Cleanup
    mpz_clear(a);
    mpz_clear(b);
    mpz_clear(p);
    mpz_clear(q);
    mpz_clear(tmp);

    // Print time taken (unless plain mode)
    if (!plain)
    {
        const double time_taken = end_time - start_time;
        if (printf("Calculation Time: %lf seconds\n", time_taken) < 0)
        {
            return EXIT_FAILURE;
        }
        if (fflush(stdout) == EOF)
        {
            return EXIT_FAILURE;
        }
    }

    return EXIT_SUCCESS;
}


</code>
</pre>

## Usage <img src="/img/gif/film3.gif" alt="file icon" class="inline-icon">

To run: `fib <nth Fibonacci number>`

To run without timing: `fib -p <nth Fibonacci number>`

## Building <img src="/img/gif/sparkles.gif" alt="file icon" class="inline-icon">

All require GMP. 

To build on UNIX:
`
gcc fib.c -o fib -lgmp -O3
`

To build for Windows on UNIX: `fib x86_64-w64-mingw32-gcc fib.c -o fib.exe -lgmp -O3`

To build for MS-DOS (djgpp): `gcc fibdos.c -o fibdos.exe -lgmp -O3`

## Download <img src="/img/gif/pink file icon.png" alt="file icon" class="inline-icon">

<a href="https://github.com/Softwave/fib.c" class="button" target="_blank"><img src="/img/gif/science_wm.png" class="button-icon">Download Source</a>

<a href="https://drive.google.com/file/d/14J-p6H7frEa7gS3aD4U8B7Q0OuOFCec8/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/msdos_16x16.png" class="button-icon">MS-DOS Binary</a>

<a href="https://drive.google.com/file/d/1Vr-EYO3pyyZrL3iWD0b7l3smiXphdK-K/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/linux_wm.png" class="button-icon">Linux Binary</a>

<a href="https://drive.google.com/file/d/1l2ooZ8hRq6a-OFhQoAofvlRNSS4wOpGw/view?usp=drive_link" class="button" target="_blank"><img src="/img/gif/win16.png" class="button-icon">Windows Binary</a>

## Credits <img src="/img/gif/axolotl2.gif" alt="file icon" class="inline-icon">

Uses [GMP](https://gmplib.org/) for arbitrary precision arithmetic. 


Originally written by [Softwave](https://s0ftwave.net/).
Massive speedups by [Francesco146](https://github.com/Francesco146).
and [LizzyFleckenstein03](https://github.com/LizzyFleckenstein03).

More additions then by myself (Softwave).

**License:** [Public Domain/CC0](https://creativecommons.org/publicdomain/zero/1.0/)


<style>
h2 {
    margin-bottom: 0em;
    margin-top: 0em;
}

.button {
    padding: 6px 10px;
}
</style>
