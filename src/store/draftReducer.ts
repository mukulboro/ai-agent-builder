export interface DraftState {
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider: string;
  agentName: string;
}

export type DraftAction =
  | { type: "SET_PROFILE"; id: string }
  | { type: "ADD_SKILL"; id: string }
  | { type: "REMOVE_SKILL"; id: string }
  | { type: "ADD_LAYER"; id: string }
  | { type: "REMOVE_LAYER"; id: string }
  | { type: "SET_PROVIDER"; provider: string }
  | { type: "SET_NAME"; name: string }
  | { type: "LOAD_AGENT"; agent: DraftState }
  | { type: "RESET" };

export const INITIAL_DRAFT: DraftState = {
  profileId: "",
  skillIds: [],
  layerIds: [],
  provider: "",
  agentName: "",
};

export function draftReducer(
  state: DraftState,
  action: DraftAction,
): DraftState {
  switch (action.type) {
    case "SET_PROFILE":
      return {
        ...state,
        profileId: state.profileId === action.id ? "" : action.id,
      };
    case "ADD_SKILL":
      return state.skillIds.includes(action.id)
        ? state
        : { ...state, skillIds: [...state.skillIds, action.id] };

    case "REMOVE_SKILL":
      return {
        ...state,
        skillIds: state.skillIds.filter((id) => id !== action.id),
      };

    case "ADD_LAYER":
      return state.layerIds.includes(action.id)
        ? state
        : { ...state, layerIds: [...state.layerIds, action.id] };

    case "REMOVE_LAYER":
      return {
        ...state,
        layerIds: state.layerIds.filter((id) => id !== action.id),
      };

    case "SET_PROVIDER":
      return {
        ...state,
        provider: state.provider === action.provider ? "" : action.provider,
      };

    case "SET_NAME":
      return { ...state, agentName: action.name };

    case "LOAD_AGENT":
      return { ...action.agent };

    case "RESET":
      return INITIAL_DRAFT;

    default:
      return state;
  }
}
