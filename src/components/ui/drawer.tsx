import { Drawer as VaulDrawer } from 'vaul';
import { cn } from '../../lib/utils';

export function Drawer(props: React.ComponentProps<typeof VaulDrawer.Root>) {
  return <VaulDrawer.Root {...props} />;
}

export function DrawerTrigger(props: React.ComponentProps<typeof VaulDrawer.Trigger>) {
  return <VaulDrawer.Trigger {...props} />;
}

export function DrawerPortal(props: React.ComponentProps<typeof VaulDrawer.Portal>) {
  return <VaulDrawer.Portal {...props} />;
}

export function DrawerOverlay({ className, ...props }: React.ComponentProps<typeof VaulDrawer.Overlay>) {
  return (
    <VaulDrawer.Overlay
      className={cn('fixed inset-0 z-50 bg-black/60 backdrop-blur-sm', className)}
      {...props}
    />
  );
}

export function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof VaulDrawer.Content>) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <VaulDrawer.Content
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 flex h-[80vh] flex-col rounded-t-2xl border-t border-slate-800 bg-slate-950',
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-3 h-1.5 w-[100px] shrink-0 rounded-full bg-slate-700" />
        {children}
      </VaulDrawer.Content>
    </DrawerPortal>
  );
}

export function DrawerTitle({ className, ...props }: React.ComponentProps<typeof VaulDrawer.Title>) {
  return (
    <VaulDrawer.Title
      className={cn('text-sm font-semibold text-white', className)}
      {...props}
    />
  );
}

export function DrawerClose(props: React.ComponentProps<typeof VaulDrawer.Close>) {
  return <VaulDrawer.Close {...props} />;
}
