export interface Photo {
  /** File name inside src/assets/photos */
  file: string;
  /** What the photo shows, for people who cannot see it */
  alt: string;
}

// The Photos section stays hidden while this list is empty.
// Example: { file: 'session.jpg', alt: 'Two students writing in notebooks' }
export const photos: Photo[] = [];
