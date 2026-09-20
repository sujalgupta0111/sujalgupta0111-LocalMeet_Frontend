import OAuthButton from "@/components/mycomponents/auth/outh/OAuthButton";
import {GoogleIcon,GithubIcon,FacebookIcon,DiscordIcon,} from "@/components/icons/OuthIcon";

const providerConfig = {
  google: {
    provider: "google",
    label: "Continue with Google",
    icon: <GoogleIcon />,
  },
  github: {
    provider: "github",
    label: "Continue with GitHub",
    icon: <GithubIcon />,

  },
  facebook: {
    provider: "facebook",
    label: "Continue with Facebook",
    icon: <FacebookIcon />,

  },
  discord: {
    provider: "discord",
    label: "Continue with Discord",
    icon: <DiscordIcon />,

  },
};

const OAuthOptions = () => {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* OAuth Providers */}
      <div className="flex w-full flex-wrap justify-center gap-x-5 gap-y-5">
        {Object.values(providerConfig).map((config) => (
          <OAuthButton
          outhconfig={config}
          isLableVisible={false}
          />
        ))}
      </div>
    </div>
  );
};

export default OAuthOptions;