import type { PluginEntry } from "../types";
import { audioClean } from "./audio-clean";
import { captionFlow } from "./caption-flow";
import { colorMatch } from "./color-match";
import { depthStudio } from "./depth-studio";
import { mediaSort } from "./media-sort";
import { multicamSync } from "./multicam-sync";
import { quiete } from "./quiete";
import { trimAssist } from "./trim-assist";

/** Ajouter une extension : créer son fichier dans ce dossier puis l'ajouter ici. */
export const plugins: PluginEntry[] = [trimAssist, captionFlow, mediaSort, colorMatch, audioClean, multicamSync, quiete, depthStudio];
