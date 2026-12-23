import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectFilteredFramesBySectionTitle } from '../../redux/frames/framesSlice';
import { selectSections } from '../../redux/sections/sectionsSlice';
import Frame from '../Frame/Frame';
import css from './FrameList.module.css';

const FrameList = () => {
  const { t } = useTranslation();
  const frames = useSelector(selectFilteredFramesBySectionTitle);
  const sections = useSelector(selectSections);

  if (frames.length === 0) {
    return <div className={css.empty}>{t('noInfo')}</div>;
  }

  return (
    <div className={css.listContainer}>
      {frames.map(frame => (
        <Frame
          key={frame.id}
          data={frame}
          sectionImage={sections.find(section => section.title === frame.sectionTitle)?.image}
        />
      ))}
    </div>
  );
};

export default FrameList;