import uniqid from "uniqid";
export const randomId = () => uniqid();
export const shortRandomId = () => uniqid.time();