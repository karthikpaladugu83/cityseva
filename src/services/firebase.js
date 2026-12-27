import app from "./auth";
export {auth} from "./auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;