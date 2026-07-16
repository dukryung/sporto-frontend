"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import type { BetSelection } from "@/types";

export interface BetSlipSelection extends BetSelection {
  matchLabel: string;
  marketLabel: string;
}

interface BetslipState {
  selections: BetSlipSelection[];
  stake: number;
}

type BetslipAction =
  | { type: "ADD_SELECTION"; selection: BetSlipSelection }
  | { type: "REMOVE_SELECTION"; selectionId: string }
  | { type: "SET_STAKE"; stake: number }
  | { type: "CLEAR" };

const initialState: BetslipState = { selections: [], stake: 0 };

function betslipReducer(state: BetslipState, action: BetslipAction): BetslipState {
  switch (action.type) {
    case "ADD_SELECTION": {
      const alreadySelected = state.selections.some(
        (selection) => selection.selectionId === action.selection.selectionId,
      );
      if (alreadySelected) {
        return {
          ...state,
          selections: state.selections.filter(
            (selection) => selection.selectionId !== action.selection.selectionId,
          ),
        };
      }

      // Only one selection per market can be active at a time (mutually exclusive outcomes).
      const withoutSameMarket = state.selections.filter(
        (selection) => selection.marketId !== action.selection.marketId,
      );
      return { ...state, selections: [...withoutSameMarket, action.selection] };
    }
    case "REMOVE_SELECTION":
      return {
        ...state,
        selections: state.selections.filter(
          (selection) => selection.selectionId !== action.selectionId,
        ),
      };
    case "SET_STAKE":
      return { ...state, stake: Math.max(0, action.stake) };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

interface BetslipContextValue {
  selections: BetSlipSelection[];
  stake: number;
  addSelection: (selection: BetSlipSelection) => void;
  removeSelection: (selectionId: string) => void;
  setStake: (stake: number) => void;
  clear: () => void;
}

const BetslipContext = createContext<BetslipContextValue | null>(null);

export function BetslipProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(betslipReducer, initialState);

  const addSelection = useCallback(
    (selection: BetSlipSelection) => dispatch({ type: "ADD_SELECTION", selection }),
    [],
  );
  const removeSelection = useCallback(
    (selectionId: string) => dispatch({ type: "REMOVE_SELECTION", selectionId }),
    [],
  );
  const setStake = useCallback(
    (stake: number) => dispatch({ type: "SET_STAKE", stake }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const value = useMemo<BetslipContextValue>(
    () => ({
      selections: state.selections,
      stake: state.stake,
      addSelection,
      removeSelection,
      setStake,
      clear,
    }),
    [state.selections, state.stake, addSelection, removeSelection, setStake, clear],
  );

  return <BetslipContext.Provider value={value}>{children}</BetslipContext.Provider>;
}

export function useBetslip() {
  const context = useContext(BetslipContext);
  if (!context) {
    throw new Error("useBetslip must be used within a BetslipProvider");
  }
  return context;
}
