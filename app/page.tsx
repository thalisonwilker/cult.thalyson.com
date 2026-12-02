import React from 'react';
import { getAllEssays } from '../src/infrastructure/content-repository';
import HomeContent from './HomeContent';

export default async function HomePage() {
  const essays = await getAllEssays();
  return <HomeContent essays={essays} />;
}
