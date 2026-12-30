# Small font files

Each file holds a few characters cut from the fontsource package of the same name: the rupee sign (`-rupee`), or arrows and subscript numbers (`-signs`).
A school's CSS lists them after the full fonts, so a page with one `₹` does not fetch the extended font (25 to 84 KB).

Made with `pyftsubset <package>/files/<font>-latin-ext-….woff2 --unicodes=U+20B9 --flavor=woff2 --layout-features='*'`.
Make them again if a font package is updated. All the fonts are under the SIL Open Font License (`OFL.txt`).
