import { Images } from '@/assets/images';
import { motion, type Variants } from 'framer-motion';

export const BannerStyle = {
  width: '570px',
  height: '717px',
  backgroundColor: '#6BC785',
  borderTopLeftRadius: '141px',
  borderTopRightRadius: '45px',
  borderBottomRightRadius: '150px',
  borderBottomLeftRadius: '62px',
  overflow: 'hidden' as const,
  backgroundImage: `url(${Images.BannerImage.src})`,
  backgroundSize: 'cover' as const,
  backgroundPosition: 'center' as const,
} as const;

export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};