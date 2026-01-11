
// Import React to provide access to the React namespace for types like ReactNode
import React from 'react';

export interface ServiceCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface GalleryItem {
  url: string;
  caption: string;
}

export interface Activity {
  title: string;
  description: string;
}
