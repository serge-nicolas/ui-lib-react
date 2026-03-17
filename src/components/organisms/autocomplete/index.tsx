import { useEffect, useState } from "react";

import { noop } from "@/lib/noop.ts";
import { Button } from "@/components/atoms/button/index.tsx";
import {
  Container,
  Direction,
} from "@/components/templates/container/index.tsx";

import { Error } from "@/components/atoms/error/index.tsx";

import { CrossIcon } from "@/components/atoms/cross/index.tsx";

import { orderBy } from "lodash";

type SuggestionType = {
  name: string;
  id?: number;
};

export type AutoCompleteProps = {
  options: SuggestionType[];
  value: string;
  label: string;
  inputId: string;
  onChange?: (value: any) => void;
  withAddCb?: (value: any) => void;
  className?: string;
  isMultiple: boolean;
  config?: {
    maxItems?: number;
    minReactiveLength?: number;
    debounceTimer?: number;
  };
};

export const AutoComplete = (props: AutoCompleteProps) => {
  const onChangeCb = props.onChange || props.withAddCb;
  const value = props.value || "";

  const [error, setError] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string>("");
  const [showHelp, setShowHelp] = useState<boolean>(true);
  const [selectedItems, setSelectedItem] = useState<SuggestionType[] | null>(
    null,
  );
  const [isMultiple] = useState(
    (props.isMultiple && props.config?.maxItems !== 1) || false,
  ); // manage the multiple selection
  const [suggestion, setSuggestion] = useState<SuggestionType | null>(null);
  const [suggestions, setSuggestions] = useState<SuggestionType[]>([]);

  const computeSuggestion = (fromString: string) => {
    if (
      !(
        (selectedItems || []).length <
        (props.config?.maxItems || (isMultiple ? 50 : 1))
      )
    ) {
      setError("Maximum number of items reached");
      setInputValue("");
      setSuggestions([]);
      setSuggestion(null);
    } else {
      if (props.options === undefined) {
        setSuggestion(null);
        setShowHelp(false);
      } else {
        setInputValue(fromString);
        setTimeout(() => {
          if (fromString.length > (props.config?.minReactiveLength || 2)) {
            const sugg = props.options
              .map((option: { name: string }, index: number) => ({
                name: option.name,
                id: index,
              }))
              .filter((option: { name: string; id: number }) => {
                return option.name
                  .toLowerCase()
                  .includes(fromString.toLowerCase());
              });
            setSuggestions(sugg);
          } else if (fromString.length === 0) {
            setShowHelp(true);
          }
        }, props.config?.debounceTimer || 500);
      }
    }
  };

  const finalizeCompletion = (event: any) => {
    if (event.target.id === props.inputId) {
      // avoid multiple refreshs

      if (
        suggestion?.name !== undefined &&
        suggestion?.name.toLowerCase() !== props.label.toLowerCase()
      ) {
        // guard to avoid full refresh
        setSelectedItem([...(selectedItems || []), suggestion]);
      }
    }
  };

  const bubbleChange = () => {
    if (onChangeCb !== undefined && selectedItems !== null) {
      onChangeCb({
        [props.inputId]: selectedItems.map((item) => item.name).join(", "),
      });
    }
  };

  const keyPressedListener = (event: any) => {
    event.key === "Enter"
      ? setTimeout(() => finalizeCompletion(event), 300)
      : noop();
    document.removeEventListener(
      "keydown",
      (event) => keyPressedListener(event),
      false,
    );
  };

  const removeSuggestion = (suggestion: SuggestionType) => {
    if (selectedItems !== null) {
      setSelectedItem(
        selectedItems.filter((item) => item.id !== suggestion.id),
      );
    }
  };

  const addItem = (item: SuggestionType) => {
    console.log(
      "props.config?.maxItems",
      (selectedItems || []).length,
      props.config?.maxItems || (isMultiple ? 50 : 1),
    );
    if (
      (selectedItems || []).length <
      (props.config?.maxItems || (isMultiple ? 50 : 1))
    ) {
      // deduplicate items
      setSelectedItem(Array.from(new Set([...(selectedItems || []), item])));
      setInputValue("");
      setSuggestions([]);
      setSuggestion(null);
    }
  };

  useEffect(() => {
    if (isMultiple && selectedItems !== null && selectedItems.length > 0) {
      bubbleChange();
    }
  }, [selectedItems]);

  // useEffect(() => {
  //   if (suggestions.length === 1) {
  //     console.log("autoSet", suggestions[0]);
  //     addItem(suggestions[0]);
  //   }
  // }, [suggestions]);

  return (
    <div className={props.className}>
      <Container direction={Direction.VERTICAL} className={"w-full"}>
        <Container
          direction={Direction.HORIZONTAL}
          className={"w-full " + props.className}
        >
          <label className="mr-4">{props.label}</label>
          <Container direction={Direction.VERTICAL}>
            <Container direction={Direction.STACKED}>
              <input
                type="text"
                id={props.inputId}
                value={inputValue}
                className={
                  "p-[0.4rem] m-0 h-auto z-50 w-full bg-transparent bg-opacity-0 focus:border-0 border border-indigo-200 col-start-1 row-start-1 text-right px-1"
                }
                onChange={(e) => computeSuggestion(e.currentTarget.value)}
              />
              <div className="col-start-1 row-start-1 grid-row-end grid-col-end grow z-60 pointer-events-none">
                {selectedItems &&
                  selectedItems.map((sugg, index) => (
                    <Button
                      size="compact"
                      key={index}
                      className="border border-indigo-200 mt-1 ml-1 pointer-events-auto"
                      label={
                        <Container direction={Direction.HORIZONTAL}>
                          <span>{sugg.name}</span>
                          <CrossIcon />
                        </Container>
                      }
                      onClick={() => removeSuggestion(sugg)}
                    />
                  ))}
              </div>
            </Container>
            {suggestions && (
              <Container
                direction={Direction.VERTICAL}
                className="flex-wrap absolute max-w-32 h-auto mt-10 text-left"
              >
                {orderBy(suggestions, ["name"], ["asc"]).map(
                  // @ts-ignore
                  (option: { id: number; name: string }) => (
                    <Button
                      size="compact"
                      key={option.id}
                      className=" border border-indigo-200"
                      label={option.name}
                      onClick={() => {
                        addItem(option as SuggestionType);
                      }}
                    />
                  ),
                )}
              </Container>
            )}
          </Container>
          {/*{onChangeCb !== undefined ? (
          <Button
            label="+"
            size="compact"
            onClick={() => {
              console.log("add", selectedItems);
            }}
          />
        ) : (
          <></>
        )}*/}
        </Container>
        {error && (
          <Error>
            <>{error}</>
          </Error>
        )}
      </Container>
    </div>
  );
};
