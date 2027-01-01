import PageSkeleton from "@/components/Skeleton";
import { Shell } from "@/components/Shell";

export default function Loading() {
  return <Shell><PageSkeleton cards={6} /></Shell>;
}
