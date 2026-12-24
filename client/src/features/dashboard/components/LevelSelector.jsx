import { useNavigate } from "react-router-dom";
import { HiOutlineAcademicCap, HiOutlineBookOpen, HiOutlineClipboardList } from "react-icons/hi";
import { IconTile } from "../../../shared/components/DesignSystem";
import { LEVELS } from "../../../shared/utils/constants";

const icons = { foundation: HiOutlineBookOpen, intermediate: HiOutlineClipboardList, final: HiOutlineAcademicCap };

export default function LevelSelector({ selectedLevel, onSelectLevel }) {
  const navigate = useNavigate();
  async function handleSelect(level) {
    if (onSelectLevel) await onSelectLevel(level);
    navigate("/subjects/" + level);
  }

  return (
    <>
      <h2>Choose your CA level</h2>
      <div className="cq-dashboard-levels">
        {Object.values(LEVELS).map((level) => {
          const LevelIcon = icons[level.id];
          return (
            <button key={level.id} type="button" data-current={selectedLevel === level.id || undefined} onClick={() => handleSelect(level.id)}>
              <IconTile><LevelIcon /></IconTile>
              <span><strong>{level.name}</strong><small>{selectedLevel === level.id ? "Current level" : "Browse subjects"}</small></span>
            </button>
          );
        })}
      </div>
    </>
  );
}
