import { memo } from "react";

const Heading = memo(({ title }: { title: string }) => {
  return (
    <h2 className="mb-3"   style={{ fontSize: "2rem", fontWeight: 800 }}
>
      {title}
    </h2>
  );
});

export default Heading;