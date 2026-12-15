import FramerWrapper from "./animation/FramerWrapper";

const Heading = ({ children }: { children: React.ReactNode }) => {
  // CUSTOM HEADING FOR ALL PAGE
  return (
    <FramerWrapper y={0} x={-100}>
      <h1 className="name_underline text-4xl max-sm:text-3xl">
        {children}
      </h1>
    </FramerWrapper>
  );
};

export default Heading;
