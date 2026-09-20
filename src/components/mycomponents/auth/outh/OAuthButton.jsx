import { Button } from "@/components/mycomponents/ui";
import { handleAuth } from "@/api/oauth/oauthlogin";


const OAuthButton = ({
  outhconfig=null,
  isLableVisible = false,
  disabled = false,
}) => {
  const handleClick = () => {
    if (!disabled ) {
      handleAuth(outhconfig.provider);
    }
  };

  return (
    <div className="flex min-w-16 flex-col items-center gap-2">
      <Button
        type="button"
        variant="outline"
        iconOnly
        onClick={handleClick}
        disabled={outhconfig.disabled}
        aria-label={outhconfig.label}
        className="
          border-slate-200
          bg-white
          shadow-sm
          transition-all duration-200
          hover:-translate-y-0.5
          hover:border-slate-300
          hover:shadow-md  "
      >
        {outhconfig.icon}
      </Button>


      {isLableVisible && (
        <span className="w-full whitespace-nowrap text-center text-xs font-medium text-slate-600">
          {outhconfig.label}
        </span>
      )}
     
    </div>
  );
};

export default OAuthButton;