

const DividerLine = ({text}) => {
    return (
    <div className="my-7 flex w-full items-center gap-4">
    <div className="h-px min-w-0 flex-1 bg-slate-200" />

    <span className="shrink-0 text-center text-[11px] font-medium tracking-wider text-slate-400 uppercase">
        {text}
    </span>

    <div className="h-px min-w-0 flex-1 bg-slate-200" />
  </div>
    );
};

export default DividerLine;