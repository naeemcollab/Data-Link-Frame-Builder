/*
 * crc.c
 * CRC division (modulo-2) for the Data Link Layer Frame Builder.
 *
 * The web page writes the bits into "work" and the generator into "gen",
 * then calls crc_divide(). The C code does the division and keeps a copy of
 * the bits after every XOR step, so the page can show the steps.
 *
 * Bits are stored as the characters '0' and '1'.
 * This file does not use any library, so it can be compiled to WebAssembly.
 */

#define MAX_BITS 1024   /* longest bit string the code can divide   */
#define MAX_GEN  40     /* longest generator (CRC-32 needs 33 bits) */

char work[MAX_BITS];                 /* the bits that are divided (changed in place) */
char gen[MAX_GEN];                   /* the generator, for example "1011"            */
char steps[MAX_BITS * MAX_BITS];     /* copy of "work" after each XOR step           */
int  step_shift[MAX_BITS];           /* where the generator was placed in each step  */

/* These functions give the page the addresses of the arrays above */
char *get_work(void)      { return work; }
char *get_gen(void)       { return gen; }
char *get_steps(void)     { return steps; }
int  *get_step_shift(void){ return step_shift; }

/*
 * Divide work[0 .. bits_len-1] by gen[0 .. gen_len-1].
 * After the call, the last (gen_len - 1) characters of "work" are the remainder.
 * Returns the number of XOR steps, or -1 if the input is too long.
 */
int crc_divide(int bits_len, int gen_len)
{
    int step_count = 0;

    if (bits_len > MAX_BITS || gen_len > MAX_GEN || gen_len < 2 || bits_len < gen_len) {
        return -1;
    }

    for (int i = 0; i <= bits_len - gen_len; i++) {
        if (work[i] == '1') {
            /* XOR the generator into the bits, starting at position i */
            for (int j = 0; j < gen_len; j++) {
                work[i + j] = (work[i + j] == gen[j]) ? '0' : '1';
            }

            /* save this step so the page can show it */
            for (int k = 0; k < bits_len; k++) {
                steps[step_count * bits_len + k] = work[k];
            }
            step_shift[step_count] = i;
            step_count++;
        }
    }
    return step_count;
}
