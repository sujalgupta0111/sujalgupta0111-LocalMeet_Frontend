export const BrandLogo = ({loginPageBrandLogoText}) => {
    return(      <div className="mb-7 flex justify-center">
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl
                bg-gradient-to-br
                from-violet-600
                via-indigo-600
                to-cyan-500
                text-xl font-bold text-white
                shadow-xl shadow-violet-500/25
                ring-8 ring-violet-50
              "
            >
             {loginPageBrandLogoText}
            </div>
          </div>)
}

export default BrandLogo;