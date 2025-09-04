export function getColors(){
    const rootStyles = getComputedStyle(document.documentElement);

    return{
        "blue-800": rootStyles.getPropertyValue('--color-blue-800'),
        "blue-700": rootStyles.getPropertyValue('--color-blue-700'),
        "red-100": rootStyles.getPropertyValue('--color-red-100'),
        "red-500": rootStyles.getPropertyValue('--color-red-500'),
        "grey": rootStyles.getPropertyValue('--color-grey')
    }

}