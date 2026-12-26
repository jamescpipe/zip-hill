from play import *
def until(pg,cond,mx=400,n=6):
    for i in range(mx):
        pg.evaluate(STEP,n)
        if pg.evaluate(cond): return True
    print('TIMEOUT',cond);return False
