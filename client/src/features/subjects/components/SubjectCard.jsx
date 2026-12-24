import { Link } from "react-router-dom";
import { HiOutlineBookOpen } from "react-icons/hi";
import { IconTile, Surface } from "../../../shared/components/DesignSystem";

export default function SubjectCard({ subject }) {
  return (
    <Surface as={Link} to={"/chapters/" + subject._id} className="cq-library-card">
      <IconTile><HiOutlineBookOpen /></IconTile>
      <div>
        <p className="cq-eyebrow">{subject.code}</p>
        <h3>{subject.name}</h3>
        {subject.description && <p className="cq-muted">{subject.description}</p>}
      </div>
      <p className="cq-library-count">{subject.totalChapters} chapters · {subject.totalQuestions} questions</p>
    </Surface>
  );
}
