// Every image on the site is declared here, so swapping imagery is a one-file change.
// To use your own photos: drop them in /public/media/ and replace the URL, e.g. '/media/port.jpg'.
// Current photos are from Unsplash (free for commercial use under the Unsplash licence).

const unsplash = (id: string, w = 2400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const media = {
  logo: '/media/bravic-logo.png', // from the logo file Bravic supplied, background made transparent
  connecting: unsplash('1578575437130-527eed3abbec'), // container vessel under gantry cranes
  opportunities: unsplash('1494412574643-ff11b0a5c1c3'), // container terminal from above
  beef: unsplash('1788178941299-b206d3f4c4c6', 1400), // raw bone-in ribeye on a dark platter
  coffee: unsplash('1447933601403-0c6688de566e', 1400), // coffee beans
};
