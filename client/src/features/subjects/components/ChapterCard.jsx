import { Link } from "react-router-dom";
import { Surface } from "../../../shared/components/DesignSystem";

export default function ChapterCard({ chapter, index }) {
  return (
    <Surface as={Link} to={"/questions/" + chapter._id} className="cq-library-card cq-chapter-row">
      <span className="cq-icon">{chapter.chapterNumber || index + 1}</span>
      <div>
        <h3>{chapter.name}</h3>
        {chapter.description && <p className="cq-muted">{chapter.description}</p>}
      </div>
      <p className="cq-library-count">{chapter.totalQuestions} questions</p>
    </Surface>
  );
}
