import { Inter } from 'next/font/google';

/**
 * The single typeface. DESIGN.md specifies Halyard Display Variable, which is
 * licensed and not in this repository; it names Inter as the structural
 * substitute. Inter is variable on the weight axis, so one file covers the two
 * weights the system uses (400 body, 500 everything else).
 */
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
