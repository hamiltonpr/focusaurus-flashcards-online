import { useMemo, useRef, useState } from "react"
import {
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Svg, { Path } from "react-native-svg"
import AppPressable from "./AppPressable"
import { colors, radius } from "../theme/colors"

export interface StrokePoint {
  x: number
  y: number
}

export type Stroke = StrokePoint[]

interface DrawingCanvasProps {
  strokes: Stroke[]
  onChange: (strokes: Stroke[]) => void
  /** When true, strokes are visible but touch drawing is disabled. */
  readOnly?: boolean
  style?: StyleProp<ViewStyle>
}

function pointsToPath(points: StrokePoint[]): string {
  if (points.length === 0) return ""
  if (points.length === 1) {
    const { x, y } = points[0]
    return `M ${x} ${y} L ${x + 0.01} ${y}`
  }
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ")
}

export default function DrawingCanvas({
  strokes,
  onChange,
  readOnly = false,
  style,
}: DrawingCanvasProps) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const strokesRef = useRef(strokes)
  strokesRef.current = strokes
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const readOnlyRef = useRef(readOnly)
  readOnlyRef.current = readOnly
  const currentStrokeRef = useRef<Stroke>([])
  const [liveStroke, setLiveStroke] = useState<Stroke>([])

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout
    setSize({ width, height })
  }

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !readOnlyRef.current,
        onMoveShouldSetPanResponder: () => !readOnlyRef.current,
        onPanResponderGrant: (event) => {
          const { locationX, locationY } = event.nativeEvent
          currentStrokeRef.current = [{ x: locationX, y: locationY }]
          setLiveStroke(currentStrokeRef.current)
        },
        onPanResponderMove: (event) => {
          const { locationX, locationY } = event.nativeEvent
          currentStrokeRef.current = [
            ...currentStrokeRef.current,
            { x: locationX, y: locationY },
          ]
          setLiveStroke(currentStrokeRef.current)
        },
        onPanResponderRelease: () => {
          const finished = currentStrokeRef.current
          currentStrokeRef.current = []
          setLiveStroke([])
          if (finished.length > 0) {
            onChangeRef.current([...strokesRef.current, finished])
          }
        },
        onPanResponderTerminate: () => {
          const finished = currentStrokeRef.current
          currentStrokeRef.current = []
          setLiveStroke([])
          if (finished.length > 0) {
            onChangeRef.current([...strokesRef.current, finished])
          }
        },
      }),
    [],
  )

  const clear = () => {
    currentStrokeRef.current = []
    setLiveStroke([])
    onChange([])
  }

  const undo = () => {
    if (strokes.length === 0) return
    onChange(strokes.slice(0, -1))
  }

  const allStrokes = liveStroke.length > 0 ? [...strokes, liveStroke] : strokes

  return (
    <View style={[styles.wrapper, style]}>
      <View
        style={styles.canvas}
        onLayout={onLayout}
        {...(readOnly ? {} : panResponder.panHandlers)}
      >
        {size.width > 0 && size.height > 0 && (
          <Svg width={size.width} height={size.height}>
            {allStrokes.map((stroke, index) => {
              const d = pointsToPath(stroke)
              if (!d) return null
              return (
                <Path
                  key={index}
                  d={d}
                  stroke={colors.foreground}
                  strokeWidth={3.5}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
            })}
          </Svg>
        )}
        {!readOnly && strokes.length === 0 && liveStroke.length === 0 && (
          <View style={styles.placeholder} pointerEvents="none">
            <Text style={styles.placeholderText}>Draw here</Text>
          </View>
        )}
      </View>

      {!readOnly && (
        <View style={styles.toolbar}>
          <AppPressable
            style={[styles.toolBtn, strokes.length === 0 && styles.toolBtnDisabled]}
            onPress={undo}
            disabled={strokes.length === 0}
          >
            <Text
              style={[styles.toolBtnText, strokes.length === 0 && styles.toolBtnTextDisabled]}
            >
              Undo
            </Text>
          </AppPressable>
          <AppPressable
            style={[styles.toolBtn, strokes.length === 0 && styles.toolBtnDisabled]}
            onPress={clear}
            disabled={strokes.length === 0}
          >
            <Text
              style={[styles.toolBtnText, strokes.length === 0 && styles.toolBtnTextDisabled]}
            >
              Clear
            </Text>
          </AppPressable>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    gap: 6,
  },
  canvas: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.secondary,
    overflow: "hidden",
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    color: colors.mutedLight,
    fontSize: 13,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  toolBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  toolBtnDisabled: {
    opacity: 0.45,
  },
  toolBtnText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  toolBtnTextDisabled: {
    color: colors.mutedLight,
  },
})
