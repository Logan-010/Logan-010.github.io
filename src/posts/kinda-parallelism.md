---
id: 4 
title: Kinda Parallelism
description: Explaining the theory behind how computers multitask
date: "2026-12-03"
---

First off, I'm going to start bold. You've been lied to! Computers don't execute
instructions at the exact same time! Well, now you've been lied to twice because
they kind of do. Kind of.

Every single app, operating system, game, browser, etc. Everything that runs on
your computer feeds instructions to the CPU to tell the computer what to
actually execute.

CPUs can only execute one actual instruction at a time. Therefore-there is no
true parallelism! If this were the '80s. Modern CPUs have multiple cores. Each
core can execute instructions actually parallel, however, each core can only
execute one instruction at a time. So for a CPU with 4 cores, only 4
instructions can actually execute in true parallel.

Well, I have more than 4 tabs in by browser open, three for my email, twenty YouTube
tabs, and this blog open! So you're wrong! My CPU is special!

<img loading="lazy" src="/blog/kinda-parallelism/tabs.jpg" alt="Browser tabs" />

<sub>My personal mess of browser tabs</sub>

Here in lies another concept: task switching. While CPUs can execute only one
instruction at a time, they're absurdly fast at doing so. However, despite being
so fast, sometimes you want multiple things going at once, for instance, your
monstrosity of opened browser tabs we all seem to have. Because of this, instead
of just doing one thing start to finish extremely fast before moving on to the
next, every operating system (OS) has a concept called task switching. Each OS
handles this differently, yet they all fall into the same concept. There are
many processes, each process wants to perform different instructions than the
others. The CPU executes instructions from one process, then switches and executes
from the next. This process is so fast that we humans cannot even recognize it,
therefore we see it as "running at the same time" even though it really isn't.

This concept is how computers can support thousands of processes running "at the
same time" even though the CPU itself can only execute one instruction at a
time!

<img loading="lazy" src="/blog/kinda-parallelism/btop.jpg" alt="Btop output" />

<sub>Roughly 397 processes running on my computer</sub>

Task switching is whats known as a "concurrency pattern". Concurrency is the
pattern of which computers make progress on various tasks through overlapping periods
of time, and this pattern, in combination with task switching is how computers
run their thousands of processes at a time.

Now, here's another concept: threads.

How do apps run stuff at the same time? Now, I've been beating the dead horse of
many browser tabs for how can computers run many processes at a time, but this
actually isn't a good example. A better one would be having a game open in one
window and some sort of streaming program in another. What this is a good
example of is threads. See, the browser (well, the process in general, not just
limited to browsers) is its own set process that can execute instructions one
at a time. But programs like web browsers can have multiple tabs open at the
same time, how does this happen?

Threads! These are units of execution handled by the OS's task scheduler
similarly to how processes themselves are. However, a thread is not an entire
process, and is just instead handled by the scheduler.

```hs
task n = forkOS $ putStr $ "Hello from thread #" ++ show n ++ "!"

main = do
  _task1 <- task 1
  _task2 <- task 2
  _task3 <- task 3

  putStr "Hello from the main thread!"

  -- Sleep 1,000,000 microseconds/1 second
  threadDelay 1000000
```

<sub>And yes, I chose Haskell because I love it. Read my previous blog on <a href="/blog/3" target="_blank">functional programming</a>.</sub>

This little program is simple, spawn 3 OS threads and have them print a number
along with greeting. Despite the main function being sequential, there is no
actual guarantee that the tasks will print their number and greeting in order.
It can be different each time simply due to the way the OS handles threads.
They're not deterministic (random).

A program can talk to the OS and request a thread, which is like another process
handled by the OS itself, except it's not another whole process. However, here
in lies another issue. A program cannot have infinite threads.

Now, not only OS's have the concept of task switching, but the processes
themselves too. Depending on how the program is written, it'll look a little
different, but some sort of runtime written into the process running itself will
manage how what's commonly called green threads (or coroutines) are spread out
across OS threads. This internal task scheduling process is structurally similar
to how the OS spreads processes out over CPU cores, or switches between
processes on a single core.

For example, the last example in Haskell can be rewritten using `forkIO` instead
of `forkOS`. This makes Haskell use its own task scheduling runtime included
with the language to run the task on a green thread rather than a full OS
thread.

```hs
task n = forkIO $ putStr $ "Hello from green thread #" ++ show n ++ "!"

main = do
  _task1 <- task 1
  _task2 <- task 2
  _task3 <- task 3

  putStr "Hello from the main thread!"

  -- Sleep 1,000,000 microseconds/1 second
  threadDelay 1000000
```

Another example, in Rust, using the Tokio runtime, you can spawn a green thread
(called a task in Tokio's language) and use it almost like a traditional OS
thread.

Worth noting, is that depending on the language used, there may or may not be a
simple way to spawn green threads. Rust does not have its own bundled runtime,
so to use green threads, you've got to pull in Tokio (a concurrent async
runtime) as a dependency.

```rs
async task(n: u32) {
  println!("Hello from green thread #{}!", n);
}

#[tokio::main]
async fn main() {
  let _task1 = task::spawn(task(1));
  let _task2 = task::spawn(task(2));
  let _task3 = task::spawn(task(3));

  println!("Hello from the main thread!");

  /// Sleep for 1000 milliseconds/1 second
  sleep_ms(1000);
}
```

So to conclude, CPUs don't actually execute instructions themselves in parallel,
except that CPUs can contain multiple cores, each executing one instruction at a
time. CPUs simulate parallel execution by switching between processes extremely
quickly according to the OS's task scheduler. Programs themselves can spawn
threads, which are their own units of "parallel" execution also running on the
OS's task scheduler. And programs can include their own task scheduler to split
up work across OS threads so that there can be theoretically infinite worker
threads while not spawning infinite OS threads.

This process of task switching and multiple threads is what powers most if not
all modern server infrastructure and allows services we use every day. Ranging
from DNS to your favorite search engine, to handle millions of users
simultaneously, even though it may not always be truly simultaneous.
