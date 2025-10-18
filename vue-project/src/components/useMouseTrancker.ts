import { onMounted, onUnmounted, ref } from "vue";
import { useEventListener } from "./useEventListener";
export const useMouseTracker = () => {
  const x = ref(0);
  const y = ref(0);

  const update = (event: MouseEvent) => {
    x.value = event.pageX;
    y.value = event.pageY;
  };
  useEventListener(window, 'mousemove', update)
  useEventListener(window, 'click',()=> console.log("Here"));
  return { x, y }
};
