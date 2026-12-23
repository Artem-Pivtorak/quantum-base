import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Filter from '../../components/Filter/Filter';
import SectionsSidebar from '../../components/SectionsSidebar/SectionsSidebar';
import FrameList from '../../components/FrameList/FrameList';
import { importFrames, clearFrames } from '../../redux/frames/framesSlice';
import { replaceSections } from '../../redux/sections/sectionsSlice';
import css from './FramesPage.module.css';

export default function FramesPage() {
  const dispatch = useDispatch();
  const { i18n, t } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language.startsWith('uk') ? 'uk' : 'en');

  // Відстежуємо зміну мови
  useEffect(() => {
    const lang = i18n.language.startsWith('uk') ? 'uk' : 'en';
    if (lang !== currentLang) {
      setCurrentLang(lang);
    }
  }, [i18n.language, currentLang]);

  // Завантаження розділів і оновлення збереженого списку
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}sections.json?cache=${Date.now()}`, {
      cache: 'no-store',
    })
      .then(res => {
        if (!res.ok) throw new Error('sections.json not found');
        return res.json();
      })
      .then(data => dispatch(replaceSections(data)))
      .catch(err => console.error('Error loading sections:', err));
  }, [dispatch]);

  // Завантаження фреймів відповідно до мови
  useEffect(() => {
    // Очищаємо попередні фрейми перед завантаженням нових
    dispatch(clearFrames());

    fetch(`${import.meta.env.BASE_URL}frames-${currentLang}.json?cache=${Date.now()}`, {
      cache: 'no-store',
    })
      .then(res => {
        if (!res.ok) throw new Error(`frames-${currentLang}.json not found`);
        return res.json();
      })
      .then(data => {
        dispatch(importFrames(data));
      })
      .catch(err => console.error('Error loading frames:', err));
  }, [dispatch, currentLang]);

  return (
    <div className={css.container}>
      <SectionsSidebar />
      <div className={css.main}>
        <header className={css.pageHeader}>
          <h1 className={css.title}>{t('title')}</h1>
          <p className={css.subtitle}>{t('subtitle')}</p>
        </header>
        <div className={css.searchContainer}>
          <Filter className={css.searchInput} placeholder={t('searchPlaceholder')} />
        </div>
        <FrameList />
      </div>
    </div>
  );
}