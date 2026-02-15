import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";

const GameCardSkeleton = () => {
  return (
    <Card.Root width="300px" borderRadius={10} overflow="hidden">
      <Skeleton height="200px" />
      <Card.Body>
        <SkeletonText height="20px" width="80%" mb="10px" />
      </Card.Body>
    </Card.Root>
  );
};

export default GameCardSkeleton;
