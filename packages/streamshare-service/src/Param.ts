/**
 * Base interface for parameters.
 */
interface ParamBase {
    /**
     * Description of the parameter.
     */
    description: string;

    /**
     * Indicates if the parameter is hidden (optional).
     */
    hidden?: boolean;

    /**
     * Parameter ID.
     */
    id: string;

    /**
     * Parameter label.
     */
    label: string;

    /**
     * Parameter value.
     */
    value?: string;
}

/**
 * Interface extending ParamBase for select-type parameters.
 */
interface ParamSelect extends ParamBase {
    /**
     * Indicates if multiple selections are allowed (optional).
     */
    multiple?: boolean;

    /**
     * Options for the select parameter.
     */
    options: {
        /** Option label. */
        label: string;

        /** Option value. */
        value: string;
    }[];

    /**
     * Parameter type: select.
     */
    type: 'select';
}

/**
 * Interface extending ParamBase for text-type parameters.
 */
interface ParamText extends ParamBase {
    /**
     * Parameter type: text.
     */
    type: 'text';
}

/** Parameters. */
export type Param = ParamText | ParamSelect;
