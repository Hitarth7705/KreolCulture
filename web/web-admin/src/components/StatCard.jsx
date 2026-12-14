import {
  motion,
  useReducedMotion,
} from "framer-motion";

export default function StatCard({
  title,
  value,
  icon: Icon,
  description,
  color = "#dce8d8",
  index = 0,
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="admin-stat-card"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        delay: reducedMotion ? 0 : index * 0.08,
      }}
    >

      <div className="admin-stat-top">

        <div
          className="admin-stat-icon"
          style={{ background: color }}
        >
          <Icon size={25} />
        </div>

      </div>

      <span className="admin-stat-title">
        {title}
      </span>

      <strong className="admin-stat-value">
        {value ?? "—"}
      </strong>

      <p>{description}</p>

    </motion.article>
  );
}