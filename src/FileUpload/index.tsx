import React, { useEffect, useRef, useState } from "react";
import type { FileUploadProps, UploadFileItem } from "../../types/FileUpload";

let seed = 0;

function formatSize(size: number | undefined) {
    if (size === void 0) return "";
    if (size < 1024) return size + " B";
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + " KB";
    return (size / 1024 / 1024).toFixed(1) + " MB";
}

export default function UiFileUpload(props: FileUploadProps) {
    let multiple = Boolean(props.multiple);
    let disabled = Boolean(props.disabled);
    let maxCount = props.maxCount === void 0 ? Infinity : props.maxCount;

    let [items, setItems] = useState<UploadFileItem[]>(props.value ? props.value.slice() : []);
    let [dragging, setDragging] = useState(false);
    let inputRef = useRef<HTMLInputElement | null>(null);
    let dragDepth = useRef(0);

    useEffect(() => {
        setItems(props.value ? props.value.slice() : []);
    }, [props.value]);

    let emit = (next: UploadFileItem[]) => {
        setItems(next);
        if (props.onChange) props.onChange.call(null, next.slice());
    };

    let accept = (source: File[]) => {
        let picked = multiple ? source : source.slice(0, 1);
        let next = items.slice();

        picked.forEach((file) => {
            if (next.length >= maxCount) {
                if (props.onReject) props.onReject.call(null, file, "超出数量上限");
                return;
            }

            if (props.maxSize !== void 0 && file.size > props.maxSize) {
                if (props.onReject) props.onReject.call(null, file, "超出体积上限");
                return;
            }

            seed += 1;
            next.push({
                id: "file-" + seed,
                name: file.name,
                size: file.size,
                type: file.type,
                file
            });
        });

        emit(next);
    };

    let reset = () => {
        if (inputRef.current) inputRef.current.value = "";
    };

    let remove = (index: number) => {
        emit(items.filter((_, position) => position !== index));
    };

    return (<ui-file-upload
        class={"ui-file-upload " + (dragging ? "dragging" : "idle") + (disabled ? " disabled" : "")}
        role="group"
        aria-label={props.ariaLabel || "文件上传"}
        aria-disabled={disabled || undefined}
        data-state={dragging ? "dragging" : "idle"}
        data-count={items.length}
        onDragEnter={(event: React.DragEvent) => {
            if (disabled) return;

            event.preventDefault();
            dragDepth.current += 1;
            setDragging(true);
        }}
        onDragOver={(event: React.DragEvent) => {
            // 不阻止默认行为的话 drop 事件不会触发
            if (disabled) return;
            event.preventDefault();
        }}
        onDragLeave={(event: React.DragEvent) => {
            if (disabled) return;

            event.preventDefault();
            dragDepth.current -= 1;
            if (dragDepth.current <= 0) {
                dragDepth.current = 0;
                setDragging(false);
            }
        }}
        onDrop={(event: React.DragEvent) => {
            if (disabled) return;

            event.preventDefault();
            dragDepth.current = 0;
            setDragging(false);

            let files = Array.prototype.slice.call(event.dataTransfer.files || []) as File[];
            if (files.length) accept(files);
        }}
    >
        <ui-file-trigger
            class={"ui-file-trigger" + (dragging ? " dragging" : "")}
            role="button"
            tabindex={disabled ? -1 : 0}
            aria-label={props.ariaLabel || "选择文件"}
            aria-disabled={disabled || undefined}
            onClick={() => {
                if (disabled) return;
                if (inputRef.current) inputRef.current.click();
            }}
            onKeyDown={(event: React.KeyboardEvent) => {
                if (disabled) return;
                if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    if (inputRef.current) inputRef.current.click();
                }
            }}
        >
            <ui-file-input class="ui-file-input">
                <input
                    ref={inputRef}
                    type="file"
                    accept={props.accept}
                    multiple={multiple}
                    disabled={disabled}
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                        let files = Array.prototype.slice.call(event.target.files || []) as File[];
                        if (files.length) accept(files);
                        reset();
                    }}
                />
            </ui-file-input>
            <ui-file-trigger-text class="ui-file-trigger-text">{
                props.children ? props.children : (dragging ? "松开即可添加" : "点击选择文件，或把文件拖到这里")
            }</ui-file-trigger-text>
        </ui-file-trigger>

        {items.length ? (<ui-file-list class="ui-file-list" role="list">
            {
                items.map((item, index) => (<ui-file-item
                    key={item.id || index}
                    class="ui-file-item"
                    role="listitem"
                    data-index={index}
                    data-name={item.name}
                >
                    <ui-file-name class="ui-file-name">{item.name}</ui-file-name>
                    <ui-file-size class="ui-file-size">{formatSize(item.size)}</ui-file-size>
                    <ui-file-remove
                        class="ui-file-remove"
                        role="button"
                        tabindex={disabled ? -1 : 0}
                        aria-label={`移除 ${item.name}`}
                        aria-disabled={disabled || undefined}
                        onClick={() => {
                            if (disabled) return;
                            remove(index);
                        }}
                        onKeyDown={(event: React.KeyboardEvent) => {
                            if (disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                remove(index);
                            }
                        }}
                    >×</ui-file-remove>
                </ui-file-item>))
            }
        </ui-file-list>) : null}
    </ui-file-upload>);
}
