# Showcase web fonts

Development-reference WOFF2 subsets downloaded from Google Fonts on 2026-11-28 so the dependency-free showcase and screenshot audit can verify actual English and Khmer font loading without a runtime network dependency.

Families: Inter, Lora, Kantumruy Pro and Moul. Production does not import these files; Next.js loads the same families through `next/font/google`.

Licenses and upstream records:

- <https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt>
- <https://github.com/google/fonts/blob/main/ofl/lora/OFL.txt>
- <https://github.com/google/fonts/blob/main/ofl/kantumruypro/OFL.txt>
- <https://github.com/google/fonts/blob/main/ofl/moul/OFL.txt>

Do not manually replace individual font binaries. Regenerate `fonts.css` and its referenced files together, then rerun the screenshot/font audit.
