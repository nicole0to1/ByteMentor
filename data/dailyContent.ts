//import { useState, useEffect } from "react";
import { ContentType } from '@/types/content';

const fetchContent = async (limit = 10) => {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=${limit}'
  );

  const data = await response.json();
  for (let i=0; i<data.length; i++) {
    data[i].imageUrl = 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg';
  }
  return data;
};

/*useEffect(() => {
  fetchContent();
}, []);*/

fetchContent();

export const DAILY_CONTENT: ContentType[] = [
  {
    id: 'daily-1',
    title: 'Effective Communication in Software Teams',
    description: 'Learn how to communicate technical concepts clearly and collaborate effectively with your team.',
    type: 'article',
    duration: 10,
    imageUrl: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg',
    categories: ['Soft Skills', 'Team Collaboration'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  },
  {
    id: 'daily-2',
    title: 'Microservices Architecture Fundamentals',
    description: 'Understand the core concepts behind microservices architecture and when to use it.',
    type: 'book',
    duration: 15,
    imageUrl: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
    categories: ['Architecture', 'System Design'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  },
  {
    id: 'daily-3',
    title: 'Behavioral Interview Techniques',
    description: 'Master the STAR method for answering behavioral questions in technical interviews.',
    type: 'podcast',
    duration: 12,
    imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    categories: ['Career Development', 'Interviews'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  }
];

 /*export const DAILY_CONTENT: ContentType[] = () => { 
  const [contentList, setContentList] = useState([]);
  let data = fetchContent();
  setContentList(data);
  console.log(contentList);
 [
  {
    id: 'daily-1',
    title: "nnnn", //contentList[0].title, //
    description: 'Learn how to communicate technical concepts clearly and collaborate effectively with your team.',
    type: 'article',
    duration: 10,
    imageUrl: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg',
    categories: ['Soft Skills', 'Team Collaboration'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  },
  {
    id: 'daily-2',
    title: 'Microservices Architecture Fundamentals',
    description: 'Understand the core concepts behind microservices architecture and when to use it.',
    type: 'book',
    duration: 15,
    imageUrl: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
    categories: ['Architecture', 'System Design'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  },
  {
    id: 'daily-3',
    title: 'Behavioral Interview Techniques',
    description: 'Master the STAR method for answering behavioral questions in technical interviews.',
    type: 'podcast',
    duration: 12,
    imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    categories: ['Career Development', 'Interviews'],
    progress: 0,
    saved: false,
    completed: false,
    hasNotes: false,
  }
];
}
*/

