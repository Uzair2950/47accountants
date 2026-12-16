import { Link, type LinkProps } from "react-router-dom";
import { pagePath } from "../../lib/pagePath";

export default function PageLink({ to, ...props }: LinkProps) {
  const target = typeof to === "string"
    ? pagePath(to)
    : to.pathname ? { ...to, pathname: pagePath(to.pathname) } : to;
  return <Link {...props} to={target} />;
}
