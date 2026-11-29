import colabNumpyLessons from './lessons_colab_numpy.js';
import pandasVisualLessons from './lessons_pandas_visual.js';

const sections = ['Google Colab', 'NumPy', 'pandas', 'Matplotlib', 'Projeto Integrador'];
const lessons = [...colabNumpyLessons, ...pandasVisualLessons];
const orderedLessons = sections.flatMap((section) =>
  lessons.filter((lesson) => lesson.section === section)
);

export default orderedLessons;
