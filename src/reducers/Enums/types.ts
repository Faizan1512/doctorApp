export interface EnumsType {
  operators: Array<dropDownType>;
  cardStatus: Array<dropDownType>;
  cardStatusReasons: Array<dropDownType>;
}

interface dropDownType {
  label: string;
  value: string;
}
