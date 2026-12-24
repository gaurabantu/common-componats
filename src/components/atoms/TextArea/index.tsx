// packages/ui-components/src/components/TextArea/index.tsx
"use client";

import React, { useId, useState, ChangeEvent, useEffect, forwardRef } from 'react';
import defaultConfig from './TextArea.config';
import { sanitizeValue } from './TextArea.utils';
import type { TextAreaProps } from './TextArea.types';
import '../ucs-field.css';

/**
 * UX4G TextArea component
 *
 * - Controlled or uncontrolled usage supported
 * - Optional sanitization via text-validator (`sanitize`, off by default)
 * - Uses size classes consistent with UX4G/Bootstrap
 * - `ref` is forwarded to the native `<textarea>`
 * - No character limit unless `maxLength` is passed
 */
const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea({
  label,
  size = '',
  className = '',
  containerClass = '',
  rows = defaultConfig.defaultRows,
  maxLength = defaultConfig.defaultMaxLength,
  fullWidth = true,
  helperText,
  errorMessage,
  showCount = false,
  status,
  resize = 'vertical',
  rounded,
  sanitize = false,
  removeChars = defaultConfig.defaultRemoveChars,
  removeEmojis = defaultConfig.defaultRemoveEmojis,
  normalizeAccents = defaultConfig.defaultNormalizeAccents,
  toCase = defaultConfig.defaultToCase,
  value,
  defaultValue,
  onChange,
  ariaLabel,
  disabled = false,
  id: idProp,
  ...props
}, ref) {
  const generatedId = useId();
  const textareaId = idProp ?? generatedId;
  const [internalValue, setInternalValue] = useState<string>(value ?? defaultValue ?? '');

  // Keep internalValue in sync when used as a controlled component
  useEffect(() => {
    if (typeof value === 'string' && value !== internalValue) {
      setInternalValue(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    let val = e.target.value ?? '';

    if (sanitize) {
      val = sanitizeValue(val, {
        removeChars,
        removeEmojis,
        normalizeAccents,
        toCase,
      });
    } else if (toCase) {
      // apply casing even without sanitize if requested
      if (toCase === 'U') val = val.toUpperCase();
      else if (toCase === 'L') val = val.toLowerCase();
      else if (toCase === 'C') val = val.charAt(0).toUpperCase() + val.slice(1);
    }

    setInternalValue(val);
    onChange?.(val, e);
  };

  const resolvedStatus = status ?? (errorMessage ? 'error' : undefined);

  const currentLength = internalValue.length;
  const footerMessage = errorMessage ?? helperText;
  const footerMessageColor =
    resolvedStatus === 'error'
      ? 'var(--color-state-error)'
      : resolvedStatus === 'warning'
        ? 'var(--color-warning-edge, var(--color-state-warning))'
        : resolvedStatus === 'success'
          ? 'var(--color-state-success)'
          : 'var(--color-text-secondary)';

  const minHeight =
    size === 'lg'
      ? 128
      : size === 'sm'
        ? 96
        : 112;

  const paddingX =
    size === 'lg'
      ? 16
      : size === 'sm'
        ? 12
        : 14;

  const paddingY =
    size === 'lg'
      ? 12
      : size === 'sm'
        ? 8
        : 10;

  const fontSize =
    size === 'sm'
      ? 'var(--text-small-size, 12px)'
      : 'var(--text-body-size, 16px)';

  const resizeValue: React.CSSProperties['resize'] =
    resize === 'horizontal'
      ? 'horizontal'
      : resize === 'both'
        ? 'both'
        : resize === 'none'
          ? 'none'
          : 'vertical';

  const borderColor =
    resolvedStatus === 'error'
      ? 'var(--color-state-error)'
      : resolvedStatus === 'warning'
        ? 'var(--color-warning-edge, var(--color-state-warning))'
        : resolvedStatus === 'success'
          ? 'var(--color-state-success)'
          : 'var(--field-border-color, var(--color-border-default))';

  const wrapperStyle: React.CSSProperties = {
    width: fullWidth ? '100%' : 'auto',
    display: fullWidth ? 'block' : 'inline-block',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: 8,
    color: 'var(--color-text-primary)',
    fontSize: 'var(--field-label-size, var(--text-secondary-size, 14px))',
    fontWeight: 'var(--field-label-weight, 500)',
    lineHeight: 'var(--field-label-line-height, 1.5)',
  };

  const textareaStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    minWidth: 0,
    minHeight,
    padding: `${paddingY}px ${paddingX}px`,
    boxSizing: 'border-box',
    resize: resizeValue,
    borderRadius:
      rounded === undefined
        ? 'var(--field-radius, var(--radius-md, 6px))'
      : rounded === '0'
        ? 0
        : rounded === '1'
          ? 'var(--radius-xs, 2px)'
          : rounded === '2'
            ? 'var(--radius-sm, 3px)'
            : rounded === '3'
              ? 'var(--radius-base, 4px)'
              : rounded === '4'
                ? 'var(--radius-md, 6px)'
                : rounded === '5'
                  ? 'var(--radius-lg, 8px)'
                  : '9999px',
    border: `var(--field-border-width, 1.5px) solid var(--ucs-field-border, ${borderColor})`,
    background: disabled
      ? 'var(--field-disabled-bg, var(--color-bg-page))'
      : 'var(--ucs-field-bg, var(--field-bg, var(--color-bg-surface)))',
    color: disabled
      ? 'var(--field-disabled-fg, var(--color-text-secondary))'
      : 'var(--color-text-primary)',
    outline: 'none',
    fontSize,
    lineHeight: 1.5,
    transition: 'border-color 150ms, background-color 150ms',
  };

  const footerRowStyle: React.CSSProperties = {
    marginTop: 8,
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  };

  const footerTextStyle: React.CSSProperties = {
    margin: 0,
    color: footerMessageColor,
    fontSize: 'var(--text-small-size, 12px)',
    lineHeight: 1.5,
  };

  const countStyle: React.CSSProperties = {
    margin: 0,
    flexShrink: 0,
    color: 'var(--color-text-secondary)',
    fontSize: 'var(--text-small-size, 12px)',
    lineHeight: 1.5,
  };

  return (
    <div className={containerClass} style={wrapperStyle}>
      {label && (
        <label htmlFor={textareaId} style={labelStyle}>
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        className={`ucs-field ${className}`.trim()}
        data-invalid={resolvedStatus === 'error' ? 'true' : undefined}
        data-status={resolvedStatus}
        style={textareaStyle}
        value={internalValue}
        rows={rows}
        maxLength={maxLength}
        onChange={handleChange}
        aria-invalid={resolvedStatus === 'error'}
        aria-label={label ? undefined : ariaLabel}
        disabled={disabled}
        {...props}
      />

      {(footerMessage || showCount) && (
        <div style={footerRowStyle}>
          <span style={footerTextStyle}>
            {footerMessage}
          </span>
          {showCount && (
            <span style={countStyle}>
              {maxLength != null ? `${currentLength} / ${maxLength}` : currentLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

TextArea.displayName = 'TextArea';

export default TextArea;
