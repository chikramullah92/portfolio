'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-glow" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="not-found-card"
      >
        <span className="eyebrow-tag">Error 404</span>
        <div className="not-found-code">404</div>
        <h1 className="not-found-title">Page not found.</h1>
        <p className="not-found-desc">
          The page you are looking for may have moved, been archived, or does not exist.
        </p>
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          Return to Portfolio
        </Link>
      </motion.div>
    </div>
  );
}
