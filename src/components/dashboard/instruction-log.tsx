import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { instructionLog } from '@/lib/data';
import { cn } from '@/lib/utils';

export function InstructionLog() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Instruction Log</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {instructionLog.map((log, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="font-medium">{log.action}</div>
                  <div className="text-sm text-muted-foreground">
                    {log.timestamp}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn({
                      'border-green-500/20 bg-green-500/10 text-green-700 dark:border-green-500/30 dark:bg-green-500/20 dark:text-green-400':
                        log.status === 'Success',
                      'border-yellow-500/20 bg-yellow-500/10 text-yellow-700 dark:border-yellow-500/30 dark:bg-yellow-500/20 dark:text-yellow-400':
                        log.status === 'Pending',
                      'border-destructive/20 bg-destructive/10 text-destructive-foreground-intense dark:border-destructive/30 dark:bg-destructive/20 dark:text-red-400':
                        log.status === 'Failed',
                    })}
                  >
                    {log.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
