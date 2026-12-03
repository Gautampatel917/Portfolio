import { DeveloperAvatar, Doodle } from "./illustrations";

export function AvatarCard({ name, title }: { name: string; title: string }) {
  return <article className="card avatar-card tone-pink">
    <Doodle kind="crown" className="avatar-crown floating" />
    <Doodle kind="spark" className="avatar-spark floating" />
    <div className="avatar-art"><DeveloperAvatar label="Original developer mascot waving behind a laptop" /></div>
    <span aria-hidden="true" className="avatar-sticker">Build. Debug. Repeat.</span>
    <div className="avatar-caption"><h2>{name}</h2><p>{title}</p></div>
  </article>;
}
