import { motion, AnimatePresence } from 'framer-motion';

export default function Notification({ notification }) {
  if (!notification) return null;

  const isWarn = notification.type === 'warn';

  return (
    <AnimatePresence>
      <motion.div
        key={notification.id}
        className={`notification ${isWarn ? 'notification-warn' : 'notification-success'}`}
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <span>{isWarn ? '⚠️' : '✅'}</span>
        <span>{notification.msg}</span>
      </motion.div>
    </AnimatePresence>
  );
}
