class PlaceholderSlide2 extends DenseListSlide {
  constructor(index) {
    super(index, {
      title: 'Placeholder: Vector DB Terms',
      items: [
        { term: 'Vector', definition: 'Numeric representation of data' },
        { term: 'Point', definition: 'A stored vector with an ID' },
        { term: 'Index', definition: 'Data structure for fast similarity search' }
      ]
    });
  }
}
