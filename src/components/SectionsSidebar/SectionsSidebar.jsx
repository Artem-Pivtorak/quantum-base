import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useOutletContext } from 'react-router-dom';
import { selectSections } from '../../redux/sections/sectionsSlice';
import { selectFrames } from '../../redux/frames/framesSlice';
import { setSelectedSectionTitle, selectSelectedSectionTitle } from '../../redux/uiSlice';
import css from './SectionsSidebar.module.css';

const SectionsSidebar = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const sections = useSelector(selectSections);
  const frames = useSelector(selectFrames);
  const selectedTitle = useSelector(selectSelectedSectionTitle);
  const { sidebarOpen, setSidebarOpen } = useOutletContext();

  const handleItemClick = (title) => {
    dispatch(setSelectedSectionTitle(title));
    // На мобільних після вибору закриваємо меню
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Затемнення фону на мобільних */}
      {sidebarOpen && <div className={css.overlay} onClick={() => setSidebarOpen(false)} />}
      <div className={`${css.sidebar} ${sidebarOpen ? css.open : ''}`}>
        <div className={css.brand}>
          <img src={`${import.meta.env.BASE_URL}images/Brain.png`} alt="" />
          <div>
            <h2>Quantum Base</h2>
            <p>{t('brandTagline')}</p>
          </div>
        </div>
        <ul className={css.sectionList}>
          <li
            className={`${css.sectionItem} ${selectedTitle === null ? css.active : ''}`}
            onClick={() => handleItemClick(null)}
          >
            <span className={css.sectionImage}>
              <span aria-hidden="true">▦</span>
            </span>
            <span className={css.sectionTitle}>{t('allKnowledge')}</span>
            <span className={css.count}>{frames.length}</span>
          </li>
          {sections.map(section => (
            <li
              key={section.id}
              className={`${css.sectionItem} ${selectedTitle === section.title ? css.active : ''}`}
              onClick={() => handleItemClick(section.title)}
            >
              <span className={css.sectionImage}>
                {section.image.startsWith('images/')
                  ? <img src={`${import.meta.env.BASE_URL}${section.image}`} alt="" />
                  : <span aria-hidden="true">{section.image}</span>}
              </span>
              <span className={css.sectionTitle}>{section.title}</span>
              <span className={css.count}>
                {frames.filter(frame => frame.sectionTitle === section.title).length}
              </span>
            </li>
          ))}
        </ul>
        <div className={css.sidebarFooter}>
          <span className={css.statusDot} />
          <span>{t('connected')}</span>
        </div>
      </div>
    </>
  );
};

export default SectionsSidebar;