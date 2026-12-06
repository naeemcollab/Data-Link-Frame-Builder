#!/bin/bash
# Compiles c/crc.c to WebAssembly (crc.wasm) and writes crc_wasm.js,
# which holds the same file as text so index.html works by double-click.
#
# You only need to run this if you change c/crc.c.
# It needs clang with the wasm32 target and wasm-ld (part of LLVM).

set -e

# -fno-builtin stops the compiler from turning loops into memcpy calls,
# because there is no C library in WebAssembly.
clang --target=wasm32 -O2 -fno-builtin -nostdlib \
  -Wl,--no-entry \
  -Wl,--export=get_work \
  -Wl,--export=get_gen \
  -Wl,--export=get_steps \
  -Wl,--export=get_step_shift \
  -Wl,--export=crc_divide \
  -o crc.wasm c/crc.c

echo "const CRC_WASM_BASE64 = \"$(base64 -w0 crc.wasm)\";" > crc_wasm.js

echo "Done: crc.wasm and crc_wasm.js are updated."
