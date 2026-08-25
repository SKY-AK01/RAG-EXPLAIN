class PlaceholderSlide1 extends NaiveWhyPayoffSlide {
  constructor(index) {
    super(index, {
      title: 'Placeholder: Parse',
      naiveText: 'Why not just read the raw file?',
      whyText: 'Raw files have layout noise (headers, footers, HTML tags).',
      payoffText: 'Extract clean text, strip noise, keep structure (tables/lists).'
    });
  }
}
