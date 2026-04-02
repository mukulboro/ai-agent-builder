import { Drawer as VaulDrawer } from 'vaul';
import { cn } from '../../lib/utils';

const Drawer = VaulDrawer;

function DrawerRoot(props: React.ComponentProps<typeof VaulDrawer.Root>) {
  return <VaulDrawer.Root {...props} />;
}

function DrawerTrigger(props: React.ComponentProps<typeof VaulDrawer.Trigger>) {
  return <VaulDrawer.Trigger {...props} />;
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof VaulDrawer.Content>) {
  return (
    <VaulDrawer.Portal>
      <VaulDrawer.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
      <VaulDrawer.Content
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 flex h-[80vh] flex-col rounded-t-[16px] border-t border-slate-800 bg-slate-950',
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-3 h-1.5 w-[100px] rounded-full bg-slate-700" />
        {children}
      </VaulDrawer.Content>
    </VaulDrawer.Portal>
  );
}

function DrawerTitle(props: React.ComponentProps<typeof VaulDrawer.Title>) {
  return <VaulDrawer.Title className="text-base font-semibold text-white" {...props} />;
}

function DrawerClose(props: React.ComponentProps<typeof VaulDrawer.Close>) {
  return <VaulDrawer.Close {...props} />;
}

export { Drawer, DrawerRoot, DrawerTrigger, DrawerContent, DrawerTitle, DrawerClose };
